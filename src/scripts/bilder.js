import { gsap } from "gsap";

/* Bewegung je Bild. Gibt eine Zeitleiste zurück, die einmal läuft. */
export function bildSpielen(id, el) {
  var q = gsap.utils.selector(el), t = gsap.timeline();
  switch (id) {
    case 'elektronik':
      t.fromTo(q('.puls path'), { strokeDashoffset: 0 }, { strokeDashoffset: -220, duration: 1.1, ease: 'power1.inOut', stagger: .12 })
        .to(q('.led'), { opacity: 1, scale: 1.35, transformOrigin: '50% 50%', duration: .18, yoyo: true, repeat: 3 }, .75); break;
    case 'kueche':
      t.to(q('.pfanne'), { rotation: -7, transformOrigin: '90% 60%', duration: .22, ease: 'power2.in' })
        .to(q('.pfanne'), { rotation: 0, duration: .5, ease: 'back.out(3)' })
        .to(q('.ei'), { y: -34, rotation: 180, transformOrigin: '50% 60%', duration: .34, ease: 'power2.out' }, .16)
        .to(q('.ei'), { y: 0, rotation: 360, duration: .32, ease: 'power2.in' }, .5)
        .set(q('.ei'), { rotation: 0 }); break;
    case 'werkstatt':
      t.to(q('.r1'), { rotation: '+=60', svgOrigin: '78 76', duration: 1.2, ease: 'power2.inOut' }, 0)
        .to(q('.r2'), { rotation: '-=102.86', svgOrigin: '150 40', duration: 1.2, ease: 'power2.inOut' }, 0); break;
    case 'holz':
      t.to(q('.saege'), { x: 22, duration: .24, ease: 'sine.inOut', yoyo: true, repeat: 5 })
        .fromTo(q('.spaene circle'), { x: 0, y: 0, opacity: 1 }, { x: function (i) { return -14 + i * 11; }, y: 40, opacity: 0, duration: .6, ease: 'power1.in', stagger: .16 }, .15)
        .set(q('.spaene circle'), { clearProps: 'all' }); break;
    case 'robotik':
      t.to(q('.prop'), { scaleX: .15, transformOrigin: '50% 50%', duration: .06, yoyo: true, repeat: 19 }, 0)
        .to(q('.drohne'), { y: -16, rotation: 4, transformOrigin: '50% 60%', duration: .55, ease: 'power2.out' }, .1)
        .to(q('.schatten'), { scaleX: .6, opacity: .5, transformOrigin: '50% 50%', duration: .55 }, .1)
        .to(q('.drohne'), { y: 0, rotation: 0, duration: .6, ease: 'power2.inOut' }, .65)
        .to(q('.schatten'), { scaleX: 1, opacity: 1, duration: .6 }, .65); break;
    case 'foto':
      t.to(q('.blende'), { rotation: 34, svgOrigin: '100 20', duration: .32, ease: 'power2.in' })
        .to(q('.blende'), { rotation: 0, duration: .6, ease: 'power2.out' }, .42); break;
    case 'funk':
      t.fromTo(q('.wellen path'), { opacity: .15 }, { opacity: 1, duration: .28, stagger: { each: .16, repeat: 1 }, ease: 'none' }); break;
    case 'draussen':
      t.to(q('.pflanze'), { rotation: 5, svgOrigin: '84 128', duration: .5, ease: 'sine.inOut' }).to(q('.pflanze'), { rotation: 0, duration: 1, ease: 'elastic.out(1,.4)' })
        .fromTo(q('.blatt'), { scale: .8, transformOrigin: '50% 100%' }, { scale: 1, duration: .5, ease: 'back.out(2)', stagger: .1 }, 0); break;
    case 'physik':
      t.to(q('.k-l'), { rotation: 32, svgOrigin: '56 14', duration: .34, ease: 'sine.out' }).to(q('.k-l'), { rotation: 0, duration: .28, ease: 'sine.in' })
        .to(q('.k-r'), { rotation: -30, svgOrigin: '143 14', duration: .3, ease: 'sine.out' }).to(q('.k-r'), { rotation: 0, duration: .28, ease: 'sine.in' })
        .to(q('.k-l'), { rotation: 18, svgOrigin: '56 14', duration: .28, ease: 'sine.out' }).to(q('.k-l'), { rotation: 0, duration: .26, ease: 'sine.in' }); break;
    case 'homelab':
      t.fromTo(q('.einschub'), { x: 0 }, { x: 8, duration: .16, yoyo: true, repeat: 1, stagger: .1, ease: 'power2.out' })
        .fromTo(q('.led2'), { opacity: .2 }, { opacity: 1, duration: .1, stagger: { each: .05, repeat: 3, yoyo: true } }, 0).to(q('.led2'), { opacity: 1, duration: .1 }); break;
    case 'ki':
      t.set(q('.wort'), { opacity: 0 }).to(q('.wort'), { opacity: 1, duration: .05, stagger: .13, ease: 'none' })
        .fromTo(q('.gelb'), { scale: .6, transformOrigin: '50% 50%' }, { scale: 1, duration: .35, ease: 'back.out(3)' }, '-=.05'); break;
    case 'rechner':
      t.fromTo(q('.taste'), { scale: 1 }, { scale: .72, transformOrigin: '50% 50%', duration: .09, yoyo: true, repeat: 1, stagger: { each: .07, from: 'random' } })
        .fromTo(q('.ziffern'), { x: 26, opacity: 0 }, { x: 0, opacity: 1, duration: .35, ease: 'power3.out' }, .5); break;
    case 'nachschlagen':
      t.to(q('.f3'), { y: -10, duration: .28, ease: 'back.out(2)' }).to(q('.f2'), { y: -7, duration: .28, ease: 'back.out(2)' }, .1)
        .to(q('.f3,.f2'), { y: 0, duration: .35, ease: 'power2.inOut' }, .6); break;
  }
  return t;
}
