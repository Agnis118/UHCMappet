function main(c)
{
    // Code...
    var s = c.getSubject();
    
    //var totalTime = c.getServer().getStates().getNumber('timer'); // Temps total en seconde
    var episode = c.getServer().getStates().getNumber('episode'); // Temps total en seconde
    s.executeCommand('/mp hud morph @p scoreboardFFA 5 {Color:16777041,DisplayName:"episode",Label:"'+episode+'",Name:"label",ForcedSettings:0b}')

}