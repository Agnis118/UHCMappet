function main(c)
{
    var s = c.getSubject();
    var teamNumber = s.getStates().getNumber('team')
    var teamName = c.getServer().getStates().getString('teamName'+teamNumber)
    var teamColor = c.getServer().getStates().getNumber('teamColor'+teamNumber)
    c.getSubject().executeCommand('/mp hud morph @p scoreboard 6 {Max:41,Color:'+teamColor+',DisplayName:"equipe",Label:"'+teamName+'",Name:"label",ForcedSettings:0b}')
}