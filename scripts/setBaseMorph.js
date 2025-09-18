function main(c)
{
    var playerName = c.getSubject().getName().toLowerCase()
    var s = c.getSubject().setMorph(mappet.createMorph('{Skin:"minecraft:skins/'+playerName+'",Name:"blockbuster.fred",ForcedSettings:0b}'))
}