function main(c)
{
    // Code...
    var s = c.getSubject();
    
    //var totalTime = c.getServer().getStates().getNumber('timer'); // Temps total en seconde
    var totalTime = c.getServer().getStates().getNumber('seuilPvp'); // Temps total en seconde
    var minutes = Math.floor(totalTime/60);
    var hours = "0" + Math.floor(minutes/60);
    seconds = "0" + (totalTime % 60);
    minutes = "0" + (minutes % 60);
    if(c.getServer().getStates().getNumber('teamSize') <= 0){
        s.executeCommand('/mp hud morph @p scoreboardFFA 2 {Max:41,Color:16777041,DisplayName:"timer",Label:"'+hours.slice(-2)+':'+minutes.slice(-2)+':'+seconds.slice(-2)+'",Name:"label",ForcedSettings:0b}')
    } else {
        s.executeCommand('/mp hud morph @p scoreboard 2 {Max:41,Color:16777041,DisplayName:"timer",Label:"'+hours.slice(-2)+':'+minutes.slice(-2)+':'+seconds.slice(-2)+'",Name:"label",ForcedSettings:0b}')
    }
}