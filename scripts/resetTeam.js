function main(c)
{
    var i = 1;
    while (c.getServer().getStates().has('teamName'+i) || c.getServer().getStates().has('teamColor'+i)){
        c.getServer().getStates().reset('teamName'+i)
        c.getServer().getStates().reset('teamColor'+i)
        i++
    }
}