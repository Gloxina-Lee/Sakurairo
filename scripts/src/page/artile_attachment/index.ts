import { slideToggle } from '../../common/util';
import math from './math';
declare namespace window {
    let jQuery: Function
    let $: Function
    let lightGallery: Function
}
function collapse() {
    //收缩、展开
    const collapseButtons = document.getElementsByClassName('collapseButton') as HTMLCollectionOf<HTMLAnchorElement>
    if (collapseButtons.length > 0) {
        const collapseListener = (e: MouseEvent) => {
            slideToggle((e.currentTarget as HTMLAnchorElement).nextElementSibling);
        }
        for (const ele of collapseButtons) {
            ele.addEventListener("click", collapseListener)
        }
    }
}
async function lightbox() {
    //init lightbox（全部从本地 Webpack Chunk 按需加载 JS 与 CSS）
    if (_iro.baguetteBox) {
        const [{ default: baguetteBox }] = await Promise.all([
            //@ts-ignore
            import('baguettebox.js'),
            //@ts-ignore
            import('baguettebox.js/dist/baguetteBox.min.css'),
        ])
        baguetteBox.run('.entry-content', {
            captions: function (element: HTMLElement) {
                return element.getElementsByTagName('img')[0].alt;
            },
            ignoreClass: 'fancybox',
        });
    } else if (_iro.fancybox) {
        if (!((window.jQuery instanceof Function) || (window.$ instanceof Function))) {
            //@ts-ignore
            const { default: jQuery } = await import('jquery')
            window.$ = jQuery
            window.jQuery = jQuery
        }
        await Promise.all([
            //@ts-ignore
            import('@fancyapps/fancybox'),
            //@ts-ignore
            import('@fancyapps/fancybox/dist/jquery.fancybox.min.css'),
        ])
    } else if (_iro.lightGallery) {
        const { default: initLightGallery } = await import('../lightGallery/import')
        initLightGallery()
    }
}

export default function article_attach() {
    collapse()
    lightbox()
    math()
}