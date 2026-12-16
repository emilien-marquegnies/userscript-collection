// ==UserScript==
// @name         Youtube Music Precise Volume Adjustement
// @name:en      Youtube Music Precise Volume Adjustement
// @name:fr      Ajustement précis du volume sur Youtube Music
// @namespace    http://tampermonkey.net/
// @version      0.7
// @description:en  Allow you to precisely chose your volume on Youtube Music
// @description:fr  Vous permet de précisément choisir votre volume sur Youtube Music
// @author       Elgem
// @match        https://music.youtube.com/*
// @icon         https://music.youtube.com/img/favicon_144.png
// @grant        GM_addStyle
// @license      MIT
// ==/UserScript==
 
(function() {
    'use strict';

    const VOLUME_RANGE_SELECTOR = ".volume-slider.style-scope.ytmusic-player-bar"

    const CUSTOME_VOLUME_INPUT_CLASS = "volume-input";

    /**
     * Styling of the user script
     */
    GM_addStyle(`
        :root{
            --paper-slider-pin-color: var(--ytmusic-color-youtubered);
            --paper-slider-font-color: green;
        }

        input::-webkit-outer-spin-button, 
        input::-webkit-inner-spin-button {
            -webkit-appearance: none; 
            margin: 0;
        }
        input[type=number] {
            -moz-appearance:textfield;
        }
        ${VOLUME_RANGE_SELECTOR}{
            width: 150px;
        }

        .${CUSTOME_VOLUME_INPUT_CLASS}{
            width : 25px; 
            background: var(--ytd-searchbox-background); 
            color: var(--ytd-searchbox-text-color); 
            border: 1px solid var(--ytd-searchbox-border-color); 
            border-radius: 10px; 
            text-align: center; 
            padding: 5px;
            outline: none;
        }
    `);



    const volumeContainer = document.querySelector(VOLUME_RANGE_SELECTOR);
    const input = document.createElement("input");

    modifyVolumeBar();
 
    createVolumeInput();

 
    /**
     * Modify the paper slider (https://github.com/PolymerElements/paper-slider/blob/master/paper-slider.js) used
     * by Youtube Music to change the step size and hook and the listener of the immediate value
     */
    function modifyVolumeBar(){
        volumeContainer.step = 1;

        volumeContainer.addEventListener("immediate-value-changed", (e) => {
            input.value = e.target.immediateValue;
        })
    }
 
    /**
     * Add an input next to the paper slider to modify manually the value of the volume
     * The value change is bubbled to the parent handler of paper slider which think it is
     * from the actual range input.
     */
    function createVolumeInput(){
        /**
         * Initialize the input
         */
        input.value = volumeContainer.value;
        input.className = CUSTOME_VOLUME_INPUT_CLASS;
        input.type = "number";
        input.min = "0";
        input.max = "100";

        /**
         * Prevent the input from modifying the slider with arrow keys keydown event
         */
        input.addEventListener("keydown", (e) => {
            e.stopImmediatePropagation()
        })

        /**
         * Insert at the start of the container
         */
        volumeContainer.insertBefore(input, volumeContainer.children[0]);
    }
})();