using System;
using System.Collections.Generic;

namespace HardcoreChallengeFormatter;

internal static class Program
{
    private static void Main(string[] args)
    {
        var challengeList = new ChallengeList();
        
        challengeList.AddChallenge("No Armor", "red");
        challengeList.AddChallenge("Speedrun 1H", "green");
        challengeList.AddChallenge("No Enchanting", "green");
        
        Console.WriteLine("\n" + challengeList.GenerateCommand() + "\n");
    }
}
