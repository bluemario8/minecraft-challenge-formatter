using System.Collections.Generic;
using System.Text;

namespace MultiCommandGenerator;

public class CommandGenerator
{
    private readonly List<string> _commandList = [];

    /// <summary>
    /// Adds a command to the command list
    /// </summary>
    /// <param name="command">command to add to the list. Slash is not necessary</param>
    public void AddCommand(string command)
    {
        _commandList.Add(
            $"{{id:command_block_minecart,Command:'{command}'}},");
    }

    /// <summary>
    /// Generates the command to enter into a command block to run multiple commands
    /// </summary>
    /// <returns>Command for command block</returns>
    public string GenerateCommand()
    {
        StringBuilder result = new StringBuilder(
            "summon falling_block ~ ~1 ~ {Time:1,BlockState:{Name:redstone_block},Passengers:[" +
            "{id:falling_block,Time:1,BlockState:{Name:activator_rail},Passengers:[" +
            "{id:command_block_minecart,Command:'gamerule commandBlockOutput false'},"
            );
        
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
