---
title: Cartes depuis framacalc
description : Outil utilisé pour développer un set
layout: cards
cards_edition: BF01
cards_version: beta
---

Cet outil est utilisé en interne pour créer les cartes. Les différentes cartes sont définies dans un tableur [Framacalc](https://framacalc.org/), le code de ce tableur peut être entré ci-dessous pour afficher les cartes. (Le code du tableur est ce qui est indiqué à la fin de l'url : `https://lite.framacalc.org/[code-a-entrer]`).

{% assign edition = page.cards_edition %}
{% assign edition_obj = site.data.editions | where: 'id', edition | first %}
{% assign version = page.cards_version | default: edition_obj.current-version %}
{% assign version_obj = edition_obj.versions | where: 'id', version | first %}
{% assign illu_dir = version_obj.illu-dir %}
{% assign illu_ext = version_obj.illu-ext %}

<script>
const EDITION = "{{edition}}";
const VERSION = "{{version}}";
const TREATMENT = "{{site.default_treatment}}";
const ILLU_DIR = "{{illu_dir}}";
const ILLU_EXT = "{{illu_ext}}";
</script>

<script src="/assets/js/framacalc-loader.js"></script>
<script src="/assets/js/papaparse.min.js"></script>

<form action="#" id="framacalc-loader">
<label for="framacalc-code">Code du framacalc</label><br/>
<input id="framacalc-code" name="framacalc-code"/><br/>
<input type="checkbox" id="remember" name="remember" value="remember"/><label for="remember">Se souvenir du code</label><br/>
<button id="load-cards">Charger les cartes</button>
</form>
