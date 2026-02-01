$(function () {
  /*=================================================
  ハンバーガ―メニュー
  ===================================================*/
  // ハンバーガーメニューをクリックした時
  $(".hamburger").on("click", function () {
    $("header").toggleClass("open");
  });
  // メニューのリンクをクリックした時
  $("nav a").on("click", function () {
    $("header").toggleClass("open");
  });

  /*=================================================
  スムーススクロール
  ===================================================*/
  // ページ内のリンクをクリックした時に動作する
  $('a[href^="#"]').click(function () {
    // クリックしたaタグのリンクを取得
    let href = $(this).attr("href");
    // ジャンプ先のid名をセット hrefの中身が#もしくは空欄なら,htmlタグをセット
    let target = $(href == "#" || href == "" ? "html" : href);
    // ページトップからジャンプ先の要素までの距離を取得
    let position = target.offset().top - $("header").outerHeight(); // ヘッダーの高さ分オフセット;
    // animateでスムーススクロールを行う   ページトップからpositionだけスクロールする
    // 600はスクロール速度で単位はミリ秒  swingはイージングのひとつ
    $("html, body").animate({ scrollTop: position }, 800, "swing");
    // urlが変化しないようにfalseを返す
    return false;
  });

  /*=================================================
  スクロール時フェード表示
  ===================================================*/
  // スクロール時のイベント

  $(window).on("scroll", function () {
    let scroll = $(this).scrollTop(); // 現在のスクロール位置
    let windowHeight = $(this).height(); // ウィンドウの高さ

    // `.section-title` を順番に処理
    $(".section-title").each(function () {
      let target = $(this).offset().top; // 要素の位置
      console.log("Scroll:", "Target:", "WindowHeight:"); // デバッグ用

      // 要素が画面内に入ったらクラスを追加
      if (scroll > target - windowHeight + 150) {
        $(this).addClass("visible");
      }
    });
  });

  // 初期表示のチェック
  $(window).trigger("scroll");


  /*=================================================
  トップに戻る
  ===================================================*/
  let pagetop = $(".to-top");
  // 最初に画面が表示された時は、トップに戻るボタンを非表示に設定
  pagetop.hide();

  // スクロールイベント（スクロールされた際に実行）
  $(window).scroll(function () {
    // スクロール位置が700pxを超えた場合
    if ($(this).scrollTop() > 700) {
      // トップに戻るボタンを表示する
      pagetop.fadeIn();

      // スクロール位置が700px未満の場合
    } else {
      // トップに戻るボタンを非表示にする
      pagetop.fadeOut();
    }
  });

  // クリックイベント（ボタンがクリックされた際に実行）
  pagetop.click(function () {
    // 0.5秒かけてページトップへ移動
    $("body,html").animate({ scrollTop: 0 }, 500);

    // イベントが親要素へ伝播しないための記述
    return false;
  });


  // $(function () {
  //.term-titleがクリックされたら、
  // $('.term-title').click(function () {
  //クリックされた.term-titleに隣接する.accordion-innerが開いたり閉じたりする。
  // $(this).next('.accordion-inner').slideToggle();
  // });
  // });


  // このコードの部分:
  // $(this).next('.accordion-inner').slideToggle();
  // これは、jQueryを使ってアコーディオンメニューの表示/非表示を切り替えるコードです。
  // ここでの各メソッドの役割を解説します：
  // $(this): これは、クリックされた要素（.term-title）を指します。
  // .next('.accordion-inner'): $(this)の次にある兄弟要素で、クラスが .accordion-inner に一致するものを選択します。
  // つまり、クリックされた.term-titleの直後にある.accordion-inner要素を選択しています。
  // .slideToggle(): 選択された要素の表示/非表示を切り替えます。
  // 要素が非表示の場合、表示状態にし、表示されている場合は非表示にします。
  // また、表示/非表示の切り替えをアニメーションで行います。
  // 要するに、この1行のコードは、
  // クリックされた.term-titleの次にある
  // .accordion-innerをスライドアップ（非表示）またはスライドダウン（表示）させる効果を持つ
  // アコーディオンメニューの制御を行っています。

  // $(function () {

  //   $('.term-title').on('click', function () {

  //     const parent = $(this).parent();
  //     const icon = $(this).find('.icon');

  //     // Aを開閉
  //     parent.find('.accordion-inner').slideToggle();

  //     // active切り替え
  //     parent.toggleClass('active');

  //     // ＋ ⇄ ×
  //     if (icon.text() === '＋') {
  //       icon.text('×');
  //     } else {
  //       icon.text('＋');
  //     }

  //   });

  // });

  $('.term-title').on('click', function () {
    const parent = $(this).closest('.term');

    parent.toggleClass('active');
    parent.find('.accordion-inner').stop(true, true).slideToggle();
  });




  /*=================================================
スクロール時アニメーション（高速化版）
==================================================*/
  $(window).on("scroll", function () {
    const scroll = $(this).scrollTop();
    const windowHeight = $(this).height();

    $(".section-title,.balloon").each(function () {
      const target = $(this).offset().top;

      if (scroll > target - windowHeight + 150) {
        // すでに付いていれば何もしない
        if (!$(this).hasClass("balloon-active") && $(this).hasClass("balloon")) {
          $(this).addClass("balloon-active");
        } else {
          // $(this).addClass("visible show slide-left slide-right");
        }
      }
    });
  });

  /* （順番に遅らせて表示） */
    $(window).on("scroll.infoCard", function () {
        const scroll = $(this).scrollTop();
        const windowHeight = $(this).height();

        $(".s_left").each(function (index) {
            const target = $(this).offset().top;
            const $el = $(this);

            if (scroll > target - windowHeight + 150) {
                // 1回だけ実行
                if (!$el.data("shown")) {
                    $el.data("shown", true);

                    setTimeout(() => {
                        $el.addClass("slide-left");
                    }, index * 100); // 0.1秒ずつ
                }
            }
        });
    });

});





