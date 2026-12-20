namespace Genesis.Simulation.Tests;

public sealed class WorldTests
{
    [Fact]
    public void Constructor_ValidSize_KeepsSize()
    {
        var world = new World(64, 36);

        Assert.Equal(64, world.Width);
        Assert.Equal(36, world.Height);
    }

    [Theory]
    [InlineData(0, 36)]
    [InlineData(64, 0)]
    [InlineData(-1, 36)]
    public void Constructor_NonPositiveSize_Throws(int width, int height)
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => new World(width, height));
    }
}
