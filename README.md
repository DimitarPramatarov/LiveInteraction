# LiveInteraction

Игри, които се разработват на живо в стрийм.

## Игри

- **Project Genesis**: виртуален свят, чиито жители живеят по правила, добавяни на живо.

## Стек

.NET 11, ASP.NET Core, SignalR, TypeScript, PixiJS, Vite, xUnit.

## Стартиране

Нужни са .NET SDK 11 и Node.js 26.

```powershell
npm --prefix src/LiveInteraction.Client ci
npm --prefix src/LiveInteraction.Client run build
dotnet run --project src/LiveInteraction.Host
```

Отвори <http://localhost:5080/genesis/>.

При работа по клиента пусни и `npm --prefix src/LiveInteraction.Client run dev`, после отвори <http://localhost:5173/genesis/>.

## Структура

- `src/LiveInteraction.Host`: сървърът, който сглобява игрите.
- `src/Games/<игра>`: логиката и сървърната част на всяка игра.
- `src/LiveInteraction.Client`: уеб клиентът, с по една страница на игра.
- `tests`: тестовете.
