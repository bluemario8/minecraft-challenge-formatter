using System;

namespace MultiCommandGenerator;

internal static class Program
{
    private static void Main(string[] args)
    {
        var cg = new CommandGenerator();
        
        cg.AddCommand("say hi");
        
        Console.WriteLine(cg.GenerateCommand());
    }
}