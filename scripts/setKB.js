function main(c)
{
    //c.send(c.getValue('strength'))
    var vectX = -c.getValue('ratioX')
    var vectZ = -c.getValue('ratioZ')
    vectX = vectX - vectX/1.5
    vectZ = vectZ - vectZ/1.5
    //c.send(vectX)
    //c.send(vectZ)   
    //c.send(c.getValue('strength'))
    var motion = c.getSubject().getMotion();
    if(motion.y == 0){
        c.getSubject().addMotion( 0, 0.25 , 0)
    }
}