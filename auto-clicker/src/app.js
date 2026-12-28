/*
    (c) 2023 kanaaa224. All rights reserved.
*/

import * as utils from 'https://cdn.jsdelivr.net/gh/kanaaa224/web-common-sources@master/utils.js';

const { $, create } = utils.dom; utils.dom.extend();

export default class App {

    constructor() {
        this.initialize();
    }

    async initialize() {
        let manifest = $('link[rel="manifest"]');

        const response = await fetch(manifest.href);
        const data     = await response.json();

        manifest = data;

        const link = create('link');

        link.rel  = 'icon';
        link.href = new URL(manifest.icons[0].src, response.url).href;

        document.head.appendChild(link);

        const title = document.title = manifest.name;

        await $('body').setHTMLWithFade(`
            <main></main>
            <header>
                <h1>${title}</h1>
                <span class="mdi mdi-apps"></span>
                <nav>
                    <h1>Menu</h1>
                    <div>
                        <button>
                            <div>
                                <span class="mdi mdi-plus"></span>
                                <h1>イベント追加</h1>
                            </div>
                            <h2>add event</h2>
                            <p>自動クリックイベントを追加...</p>
                        </button>
                    </div>
                </nav>
            </header>
            <footer>
                <p>© 2026 <a href="https://kanaaa224.github.io" target="_blank">kanaaa224</a>. All rights reserved.</p>
            </footer>
        `);

        await $('main').setHTMLWithFade(`
            <article>
                <section>
                    <h1>イベント登録無し</h1>
                    <p>
                        まだ自動クリックイベントは登録されていません。<br>
                        右上のメニューから追加してください。
                    </p>
                </section>
            </article>
        `);

        $('header nav button:nth-child(1)').onclick = () => { this.dialogOpen(); };
        $('header nav button:nth-child(2)').onclick = () => { this.outputShow(); };
    }

    async dialogOpen() {
        if($('dialog')) return;

        let dialog = null;

        $('body').add(dialog = create('dialog'));

        await dialog.setHTMLWithFade(`
            <div>
                <div class="header">
                    <h1>
                        <span class="mdi mdi-plus"></span> イベント追加
                    </h1>
                    <p>イベント新規登録</p>
                </div>
                <div class="main">
                    <input placeholder="URL">
                    <input placeholder="セレクター（要素の指定）">
                    <button>
                        <label for="A">操作:</label>
                        <select id="A">
                            <option value="1">ボタン押下</option>
                            <option value="2">入力欄入力</option>
                        </select>
                    </button>
                    <input placeholder="入力欄 入力値">
                </div>
                <div class="footer">
                    <button id="close">閉じる</button>
                    <button class="A" id="proceed">登録</button>
                </div>
            </div>
        `);

        dialog.on('click', e => { if(e.target === dialog) this.dialogClose(); });

        $('button#close', dialog).on('click', e => { this.dialogClose(); });

        $('button#proceed', dialog).on('click', e => {
            dialog.css('pointer-events: none;');

            $('div.footer', dialog).css('opacity: .5;');

            $('button#proceed', dialog).insertAdjacentHTML('afterbegin', '<span class="mdi mdi-loading mdi-spin"></span> ');

            setTimeout(() => {
                dialog.css('');

                $('div.footer', dialog).css('');

                $('button#proceed span.mdi', dialog).remove();

                this.outputShow();
            }, 3000);
        });
    }

    async dialogClose() {
        await $('dialog').setHTMLWithFade('');

        $('dialog').remove();
    }

    async outputShow() {
        if($('output')) return;

        let output = null;

        $('body').add(output = create('output', { style: 'inset-block-end: -5rem;' }));

        await output.setHTMLWithFade(`
            <div>
                <h1>
                    <span class="mdi mdi-check-circle"></span> 登録しました
                </h1>
            </div>
        `);

        output.css('');

        setTimeout(this.outputHide, 3000);
    }

    async outputHide() {
        await $('output').setHTMLWithFade('');

        $('output').remove();
    }

}