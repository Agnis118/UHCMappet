function main(c)
{
    var players = c.getServer().getAllPlayers();
    var message = mappet.createCompound();
    message.setString("text", "<Console> "+c.getValue('message'));
    message.setString("color", "green");

    for (var i in players)
    {
        players[i].sendRaw(message);
    }
}