function main(c)
{
    var coarse_dirt = mappet.createBlockState("minecraft:air", 1);

    c.getWorld().setBlock(coarse_dirt, c.getValue('x'), c.getValue('y'), c.getValue('z'));
    
    c.executeCommand('/summon Item '+c.getValue('x')+' '+c.getValue('y')+' '+c.getValue('z')+' {Item:{id:"'+c.getValue('item')+'",Count:1b}}')
}