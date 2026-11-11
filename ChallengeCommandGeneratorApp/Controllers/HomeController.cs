using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using ChallengeCommandGeneratorApp.Models;
using MultiCommandGenerator;

namespace ChallengeCommandGeneratorApp.Controllers;

public class HomeController : Controller
{
    public IActionResult Index()
    {
        return View();
    }

    [HttpPost]
    public IActionResult GenerateCommand()
    {
        var form = Request.Form;
        int challenges = form["challenge"].Count;
        // Console.WriteLine(challenges);
        // Console.WriteLine(Request.Form["challenge"]);
        
        var sg = new ScoreboardGenerator();

        for (int i = 0; i < challenges; i++)
        {
            sg.AddTextLine(text: form["challenge"][i] ?? "default", color: form["color"][i] ?? "white");
            // Console.WriteLine("Added command!");
        }

        ViewBag.Command = sg.GenerateCommand();

        return View("Index");
    }

    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error()
    {
        return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
    }
}