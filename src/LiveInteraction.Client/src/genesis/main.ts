import { HubConnectionBuilder, HubConnectionState } from '@microsoft/signalr';
import { MapView } from './mapView';
import { PersistentRetryPolicy, retryDelayInMilliseconds } from './persistentRetryPolicy';
import type { WorldSnapshot } from './worldSnapshot';

const hubPath = '/hubs/genesis';

const container = document.querySelector<HTMLElement>('#map')!;
const status = document.querySelector<HTMLElement>('#status')!;

const connection = new HubConnectionBuilder()
  .withUrl(hubPath)
  .withAutomaticReconnect(new PersistentRetryPolicy())
  .build();
const mapView = new MapView();

async function connect(): Promise<void> {
  try {
    await connection.start();
  } catch (error) {
    console.error(error);
    status.textContent = 'Няма връзка със сървъра, свързване отново…';
    setTimeout(connect, retryDelayInMilliseconds);
    return;
  }

  await loadWorld();
}

async function loadWorld(): Promise<void> {
  try {
    const world = await connection.invoke<WorldSnapshot>('GetWorld');
    mapView.show(world);
    status.textContent = `Свят ${world.width} × ${world.height}`;
  } catch (error) {
    console.error(error);

    if (connection.state === HubConnectionState.Connected) {
      status.textContent = 'Светът не се зареди. Презареди страницата.';
    }
  }
}

connection.onreconnecting(() => {
  status.textContent = 'Връзката прекъсна, свързване отново…';
});
connection.onreconnected(loadWorld);
connection.onclose(connect);

try {
  await mapView.attach(container);
  await connect();
} catch (error) {
  console.error(error);
  status.textContent = 'Картата не се зареди. Презареди страницата.';
}
