using Genesis.Simulation;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Routing;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;

namespace Genesis.Server;

public static class GenesisModule
{
    public const string HubPath = "/hubs/genesis";

    public static IServiceCollection AddGenesis(this IServiceCollection services, IConfiguration configuration)
    {
        services.Configure<GenesisOptions>(configuration.GetSection(GenesisOptions.SectionName));
        services.AddSingleton(CreateWorld);

        return services;
    }

    public static IEndpointRouteBuilder MapGenesis(this IEndpointRouteBuilder endpoints)
    {
        endpoints.MapHub<GenesisHub>(HubPath);

        return endpoints;
    }

    private static World CreateWorld(IServiceProvider services)
    {
        var options = services.GetRequiredService<IOptions<GenesisOptions>>().Value;

        return new World(options.MapWidth, options.MapHeight);
    }
}
