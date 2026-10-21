using System;
using TextCopy;
using MultiCommandGenerator;

namespace HardcoreChallengeFormatter;

internal static class Program
{
    private static void Main(string[] args)
    {
        // var challengeList = new ChallengeList();
        //
        // challengeList.AddChallenge("No Armor", "red");
        // challengeList.AddChallenge("Speedrun 1H", "green");
        // challengeList.AddChallenge("No Enchanting", "green");
        //
        // Console.WriteLine("\n" + challengeList.GenerateCommand() + "\n");
        // CommandGeneratorTest();
        ScoreboardGeneratorTest();
    }

    private static void ScoreboardGeneratorTest()
    {
        var sg = new ScoreboardGenerator("Challenges");
        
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