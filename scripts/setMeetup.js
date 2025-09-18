function main(c)
{
    var meetup = c.getServer().getStates().getNumber('seuilMeetup')
    var timer = c.getServer().getStates().getNumber('timer')
    
    if(timer > meetup){
        c.getServer().getStates().setNumber('meetup', 1)
    }
}