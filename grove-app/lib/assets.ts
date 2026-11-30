/** Replaceable garden and tree artwork. Growth selection follows the server stage. */
export const assetConfig={
 background:'/Nearly/grove/garden/glade-v2.webp',
 seasons:{spring:'/Nearly/grove/garden/season-spring.webp',summer:'/Nearly/grove/garden/season-summer.webp',autumn:'/Nearly/grove/garden/season-autumn.webp',winter:'/Nearly/grove/garden/season-winter.webp'},
 visitors:{sleep:'/Nearly/grove/garden/cat-sleep.webp',awake:'/Nearly/grove/garden/cat-awake.webp',butterfly:'/Nearly/grove/garden/butterfly.webp',bird:'/Nearly/grove/garden/bird.webp'},
 trees:[
  {src:'/Nearly/grove/trees/stage-1.webp',description:'A tender sprout with sage leaves and a small pink heart bud.'},
  {src:'/Nearly/grove/trees/stage-2.webp',description:'A graceful sapling with curving branches, leaves and pale pink buds.'},
  {src:'/Nearly/grove/trees/stage-3.webp',description:'A young cherry tree with twisting bark, leaves and its first blossoms.'},
  {src:'/Nearly/grove/trees/stage-4.webp',description:'A full cherry blossom tree with pink and cream flowers and hanging hearts.'},
  {src:'/Nearly/grove/trees/stage-5.webp',description:'An anniversary tree with a lush blossom canopy, golden lanterns and heart charms.'}
 ]
} as const;
