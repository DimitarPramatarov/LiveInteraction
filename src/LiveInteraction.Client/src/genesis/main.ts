import { HubConnectionBuilder } from '@microsoft/signalr';
import { MapView } from './mapView';
import type { WorldSnapshot } from './worldSnapshot';

const hubPath = '/hubs/genesis';

const container = document.querySelector<HTMLElement>('#map')!;
const status = document.querySelector<HTMLElement>('#status')!;

const connection = new HubConnectionBuilder().withUrl(hubPath).withAutomaticReconnect().build();
const mapView = new MapView();

async function loadWorld(): Promise<void> {
  const world = await connection.invoke<WorldSnapshot>('GetWorld');
  mapView.show(world);
  status.textContent = `Свят ${world.width} × ${world.height}`;
}

function showError(error: unknown): void {
  console.error(error);
  status.textContent = 'Няма връзка със сървъра. Презареди страницата.';
}

connection.onreconnecting(() => {
  status.textContent = 'Връзката прекъсна, свързване отново…';
});
connection.onreconnected(() => loadWorld().catch(showError));
connection.onclose(showError);

try {
  await mapView.attach(container);
  await connection.start();
  await loadWorld();
} catch (error) {
  showError(error);
}
