function main(c)
{
    var bus = c.getServer().getStates().getNumber('seuilMeetup')
    var timer = c.getServer().getStates().getNumber('timer')
    if(timer > bus && c.getServer().getStates().getNumber('dimensionBus') != 0){
        c.getServer().getStates().setNumber('bus', 1)
    }
}