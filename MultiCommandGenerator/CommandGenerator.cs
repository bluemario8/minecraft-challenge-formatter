using System.Text;

namespace MultiCommandGenerator;

public class CommandGenerator
{
    private readonly List<string> _commandList = [];

    /// <summary>
    /// Adds a challenge to the challenge list
    /// </summary>
    /// <param name="challenge"></param>
    /// <param name="color">Can be either a minecraft color name or a hex code like #ff0000</param>
    public void AddCommand(string command)
    {
        _commandList.Add(command);
    }

    /// <summary>
    /// Generates the command to enter into a command block to create the scoreboard and challenges
    /// </summary>
    /// <returns>Command for command block</returns>
    public string GenerateCommand()
    {
        StringBuilder result = new StringBuilder(
            "summon falling_block ~ ~1 ~ {Time:1,BlockState:{Name:redstone_block},Passengers:[" +
            "{id:falling_block,Time:1,BlockState:{Name:activator_rail},Passengers:[" +
            "{id:command_block_minecart,Command:'gamerule commandBlockOutput false'}," +
            "{id:command_block_minecart,Command:'scoreboard objectives add Challenges dummy'}" +
            ",{id:command_block_minecart,Command:'scoreboard objectives setdisplay sidebar Challenges'},");
        
        foreach (string command in _commandList)
        {
            result.Append(command);
        }

        result.Append("{id:command_block_minecart,Command:'setblock ~ ~1 ~ command_block{auto:1,Command:" + 
                  "\"fill ~ ~ ~ ~ ~-3 ~ air\"}'},{id:command_block_minecart,Command:'kill @e[" + 
                  "type=command_block_minecart,distance=..1]'}]}]}");

        return result.ToString();
    }
}
