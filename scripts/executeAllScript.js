function main(c)
{
    var players = c.getServer().getAllPlayers();

    for (var i in players){
        players.executeScript("example_script.js");
    }
}