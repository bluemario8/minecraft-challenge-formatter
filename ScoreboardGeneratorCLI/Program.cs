using System;
using System.Collections.Generic;
using System.Text.Json;
using TextCopy;
using MultiCommandGenerator;

namespace HardcoreChallengeFormatter;

internal static class Program
{
    public class ChallengeData
    {
        public string? Challenge { get; set; }
        public string? Color { get; set; }
    }

    public class ChallengeList
    {
        public List<ChallengeData>? Challenges { get; set; }
    }
    
    private static void Main(string[] args)
    {
        // CommandGeneratorTest();
        // ScoreboardGeneratorTest();
        string json =
            """[{"challenge":"Hardcore","color":""},{"challenge":"No Shield","color":""}]""";
        var options = new JsonSerializerOptions
        {
            PropertyNamingPolicy = JsonNamingPolicy.CamelCase
        };
        List<ChallengeData>? obj = JsonSerializer.Deserialize<List<ChallengeData>>(json, options);
        
        Console.WriteLine(obj);
        foreach (var challengeData in obj)
        {
            Console.WriteLine(challengeData.Challenge + " " + challengeData.Color);
        }
    }

    private static void ScoreboardGeneratorTest()
    {
        var sg = new ScoreboardGenerator("Challenges", "chal");
        
        sg.AddTextLine("UHC", "red"); 
        sg.AddTextLine("No Shield", "green");

        string generatedCommand = sg.GenerateCommand();
        Console.WriteLine(generatedCommand);
        ClipboardService.SetText(generatedCommand);
    }
    
    private static void CommandGeneratorTest()
    {
        var cg = new CommandGenerator();
        
        cg.AddCommand("say hi");
        cg.AddCommand("say hi");
        cg.AddCommand("say hi");
        cg.AddCommand("say hi");
        cg.AddCommand("say hello");

        string generatedCommand = cg.GenerateCommand();
        Console.WriteLine(generatedCommand);
        ClipboardService.SetText(generatedCommand);
    }
}