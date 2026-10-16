using System;
using System.Collections.Generic;

namespace HardcoreChallengeFormatter;

/// <summary>
/// A class that stores a list of challenges and a respective color to be generated into a Minecraft scoreboard
/// with a single command block
/// </summary>
public class ChallengeList
{
    private int challengeId = 0;
    private List<string> commandList = [];

    /// <summary>
    /// Adds a challenge to the challenge list
    /// </summary>
    /// <param name="challenge"></param>
    /// <param name="color">Can be either a minecraft color name or a hex code like #ff0000</param>
    public void AddChallenge(string challenge, string color)
    {
        commandList.Add(ScoreboardChallengeHelper(challenge, color));
    }

    /// <summary>
    /// Generates the command to enter into a command block to create the scoreboard and challenges
    /// </summary>
    /// <returns>Command for command block</returns>
    public string GenerateCommand()
    {
        String result = "summon falling_block ~ ~1 ~ {Time:1,BlockState:{Name:redstone_block},Passengers:[" +
                        "{id:falling_block,Time:1,BlockState:{Name:activator_rail},Passengers:[" +
                        "{id:command_block_minecart,Command:'gamerule commandBlockOutput false'}," +
                        "{id:command_block_minecart,Command:'scoreboard objectives add Challenges dummy'}" +
                        ",{id:command_block_minecart,Command:'scoreboard objectives setdisplay sidebar Challenges'},";
        foreach (string command in commandList)
        {
            result += command;
        }

        result += "{id:command_block_minecart,Command:'setblock ~ ~1 ~ command_block{auto:1,Command:" + 
                  "\"fill ~ ~ ~ ~ ~-3 ~ air\"}'},{id:command_block_minecart,Command:'kill @e[" + 
                  "type=command_block_minecart,distance=..1]'}]}]}";

        return result;
    }

    /// <summary>
    /// Generates the middle of the command with the challenge name and color
    /// </summary>
    /// <param name="challenge"></param>
    /// <param name="color">Can be either a minecraft color name or a hex code like #ff0000</param>
    /// <returns></returns>
    private string ScoreboardChallengeHelper(string challenge, string color)
    {
        int id = GetNextId();
        
        return
            $"{{id:command_block_minecart,Command:'scoreboard players display name {id} Challenges " + 
            $"{{\"text\":\"{challenge}\",\"color\":\"{color}\"}}'}}," +
            $"{{id:command_block_minecart,Command:'scoreboard players display numberformat {id} Challenges blank'}},";
    }

    private int GetNextId()
    {
        challengeId++;
        return challengeId;
    }
}