using System;

namespace MultiCommandGenerator;

/// <summary>
/// Generates a one block command to display the scoreboard name and multiple lines of text like challenges
/// </summary>
public class ScoreboardGenerator : CommandGenerator
{
    private int _incrementId = 0;
    private readonly string _scoreboardDisplayName;
    private readonly string _scoreboardObjectiveName;

    public ScoreboardGenerator(string scoreboardDisplayName = "Scoreboard") :
        this(scoreboardDisplayName, scoreboardDisplayName.ToLower().Replace(" ", "_"))
    {
    }

    public ScoreboardGenerator(string scoreboardDisplayName, string scoreboardObjectiveName)
    {
        if (scoreboardObjectiveName.Contains(' '))
            throw new ArgumentException("Scoreboard objective name cannot contain spaces");
        
        _scoreboardDisplayName = scoreboardDisplayName;
        _scoreboardObjectiveName = scoreboardDisplayName;
        
        AddCommand($"scoreboard objectives add {_scoreboardObjectiveName} dummy");
        AddCommand($"scoreboard objectives setdisplay sidebar {_scoreboardObjectiveName}");
        AddCommand($"scoreboard objectives modify {_scoreboardObjectiveName} displayname {_scoreboardDisplayName}");
        AddCommand($"scoreboard objectives modify {_scoreboardObjectiveName} numberformat blank");
    }

    /// <summary>
    /// Adds a scoreboard text line on the sidebar
    /// </summary>
    /// <param name="text">Text to display</param>
    /// <param name="color">Color of the text</param>
    public void AddTextLine(string text, string color = "white")
    {
        AddCommand($"scoreboard players display name {GetNextId()} {_scoreboardObjectiveName} " +
                   $"{{\"text\":\"{text}\",\"color\":\"{color}\"}}");
    }

    private int GetNextId()
    {
        return System.Threading.Interlocked.Increment(ref _incrementId);
    }
}