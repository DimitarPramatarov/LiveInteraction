using Genesis.Simulation;
using Microsoft.AspNetCore.SignalR;

namespace Genesis.Server;

public sealed class GenesisHub : Hub
{
    private readonly World _world;

    public GenesisHub(World world)
    {
        _world = world;
    }

    public WorldSnapshot GetWorld()
    {
        return new WorldSnapshot(_world.Width, _world.Height);
    }
}
