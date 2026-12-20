namespace Genesis.Server;

public sealed class GenesisOptions
{
    public const string SectionName = "Genesis";

    public int MapWidth { get; set; } = 64;

    public int MapHeight { get; set; } = 36;
}
