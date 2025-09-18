function main(c)
{
    c.executeCommand('/worldborder set '+c.getServer().getStates().getNumber('borderInitial')*2)
    c.getServer().getStates().setNumber('border', c.getServer().getStates().getNumber('borderInitial'))
}