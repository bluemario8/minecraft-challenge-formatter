using System.Diagnostics;
using System.Text.Json;
using System.Text.Json.Nodes;
using Microsoft.AspNetCore.Mvc;
using ChallengeCommandGeneratorApp.Models;
using ChallengeCommandGeneratorApp.Models.Home;
using MultiCommandGenerator;

namespace ChallengeCommandGeneratorApp.Controllers;

public class HomeController : Controller
{
    public IActionResult Index()
    {
        return View();
    }

    public IActionResult GenerateCommand([FromBody] JsonElement data)
    {
        // Converts JSON "data" to a list of ChallengeData
        var options = new JsonSerializerOptions
        {
            PropertyNamingPolicy = JsonNamingPolicy.CamelCase
        };
        List<ChallengeData>? challengeList = JsonSerializer.Deserialize<List<ChallengeData>>(data.ToString(), options);
        
       
        // Initialize and populate ScoreboardGenerator
        var sg = new ScoreboardGenerator("Challenges");
        foreach (ChallengeData challenge in challengeList)
        {
            sg.AddTextLine(
                text:  challenge.Challenge ?? "default", 
                color: String.IsNullOrWhiteSpace(challenge.Color) ? "white" : challenge.Color);
        }

        string command = sg.GenerateCommand();
        
        Thread.Sleep(500); // Artificial delay

        return Content(command);
    }

    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error()
    {
        return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
    }
}