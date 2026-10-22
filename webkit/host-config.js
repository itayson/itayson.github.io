/* Tayson PS4 webkit - central host configuration */
(function () {
    "use strict";
    function versionNumber(version) {
        var m = String(version || "").match(/^(\d+)\.(\d+)$/);
        if (!m) return -1;
        return (parseInt(m[1], 10) * 100) + parseInt(m[2], 10);
    }
    var cfg = {
        release: "20261022-01",
        maxRepairAttempts: 2,
        runtimeProfile: "low-memory",
        payload: {
            label: "GoldHEN v2.4b18.9",
            version: "2.4b18.9",
            bytes: 291808,
            sha256: "ab1849d66816a9f4a3d155b06b51cdc5eb07a7fc5bd4333c90e3af74f802b2b2"
        },
        routes: {
            "11.50": { verified: true, family: "lapse" },
            "12.00": { verified: true, family: "lapse" },
            "12.02": { verified: true, family: "lapse" },
            "12.50": { verified: true, family: "poops" },
            "12.52": { verified: true, family: "poops" },
            "13.00": { verified: true, family: "poops" }
        },
        rangeRoutes: [
            { min: 700, max: 960, verified: true, family: "psfree" },
            { min: 1000, max: 1102, verified: true, family: "css" }
        ],
        families: {
            psfree: { label: "PSFree + Lapse", entry: "vendor/psfree/alert.mjs", cachePage: "cache_psfree.html?v=20261022-01", manifest: "psfree.manifest", cacheKey: "tayson_cache_psfree_build", cacheBuild: "20261022-PS11" },
            css: { label: "CSSFontFace + Lapse", entry: "vendor/css/src/main.js", cachePage: "cache_css.html?v=20261022-01", manifest: "css.manifest", cacheKey: "tayson_cache_css_build", cacheBuild: "20261022-C11" },
            lapse: { label: "Lapse", entry: "chain_lapse.js", cachePage: "cache_lapse.html?v=20261022-01", manifest: "lapse.manifest", cacheKey: "tayson_cache_lapse_build", cacheBuild: "20261022-L13" },
            poops: { label: "Poops", entry: "chain_poops.js", cachePage: "cache_poops.html?v=20261022-01", manifest: "poops.manifest", cacheKey: "tayson_cache_poops_build", cacheBuild: "20261022-P13" }
        },
        manualFirmware: {
            "7.00": "psfree",
            "7.50": "psfree",
            "7.51": "psfree",
            "8.00": "psfree",
            "8.50": "psfree",
            "8.52": "psfree",
            "9.00": "psfree",
            "9.03": "psfree",
            "9.50": "psfree",
            "9.60": "psfree",
            "10.00": "css",
            "10.50": "css",
            "11.00": "css",
            "11.02": "css",
            "11.50": "lapse",
            "12.00": "lapse",
            "12.02": "lapse",
            "12.50": "poops",
            "12.52": "poops",
            "13.00": "poops"
        }
    };
    cfg.versionNumber = versionNumber;
    cfg.resolveRoute = function (version) {
        var exact = cfg.routes[version], num, i, rule;
        if (exact) return exact;
        num = versionNumber(version);
        if (num < 0) return null;
        for (i = 0; i < cfg.rangeRoutes.length; i++) {
            rule = cfg.rangeRoutes[i];
            if (num >= rule.min && num <= rule.max) {
                return { verified: rule.verified, family: rule.family };
            }
        }
        return null;
    };
    window.TaysonHostConfig = cfg;
}());
