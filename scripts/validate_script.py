"""
FrameGlide v3.5 Foolproof Script & Genre Guardrail Validator.

Designed specifically so any AI agent or operator catches genre mismatches, typos,
missing screenshots, dark-theme mistakes, or overcrowded captions BEFORE rendering.

Usage:
  python scripts/validate_script.py episodes/<your-episode>
"""

import difflib
import json
import sys
from pathlib import Path

VALID_GENRES = {
    "github": {
        "default_opener": "github_repo_tour",
        "allowed_openers": {
            "github_repo_tour",
            "github_snippet_deck",
            "github_spotlight_crop",
            "github_doc_park_pills",
        },
        "recommended_themes": [
            "L10_comic_cream",
            "L11_mint_grid",
            "L12_sky_notebook",
            "L13_editorial_ivory",
            "L14_apricot_pop",
            "L15_lilac_studio",
        ],
    },
    "news": {
        "default_opener": "news_comic_duel",
        "allowed_openers": None,
        "recommended_themes": ["L10_comic_cream", "L16_vox_sunburst", "L13_editorial_ivory", "L14_apricot_pop"],
    },
    "knowledge": {
        "default_opener": "knowledge_whiteboard",
        "allowed_openers": None,
        "recommended_themes": ["L12_sky_notebook", "L11_mint_grid", "L15_lilac_studio", "L13_editorial_ivory"],
    },
    "data": {
        "default_opener": "data_before_after",
        "allowed_openers": None,
        "recommended_themes": ["L13_editorial_ivory", "L10_comic_cream", "L12_sky_notebook", "L11_mint_grid"],
    },
    "hook": {
        "default_opener": "hook_poster_slam",
        "allowed_openers": None,
        "recommended_themes": ["L10_comic_cream", "L11_mint_grid", "L14_apricot_pop", "L13_editorial_ivory"],
    },
    "story": {
        "default_opener": "story_character_talk",
        "allowed_openers": None,
        "recommended_themes": ["L10_comic_cream", "L13_editorial_ivory", "L14_apricot_pop"],
    },
}

ALL_30_TEMPLATES = {
    # 1. GitHub (#01-#06)
    "github_repo_tour",
    "github_snippet_deck",
    "github_spotlight_crop",
    "github_cursor_flyover",
    "github_doc_park_pills",
    "github_step_cards_3d",
    # 2. News (#07-#11)
    "news_comic_duel",
    "news_vox_collage",
    "news_cursor_doc",
    "news_scroll_brake",
    "news_research_stack",
    # 3. Knowledge (#12-#16)
    "knowledge_whiteboard",
    "knowledge_hub_map",
    "knowledge_bezier_converge",
    "knowledge_3d_roadmap",
    "knowledge_blueprint_trace",
    # 4. Data (#17-#21)
    "data_before_after",
    "data_nyt_chart",
    "data_giant_stat",
    "data_retro_gauge",
    "data_timeline_travel",
    # 5. Hook (#22-#26)
    "hook_poster_slam",
    "hook_light_flip",
    "hook_error_retype",
    "hook_slot_cycle",
    "hook_comic_split",
    # 6. Story (#27-#30)
    "story_character_talk",
    "story_archival_scrapbook",
    "story_annual_review",
    "story_sketch_to_color",
}

VALID_LIGHT_THEMES = {
    "L1_claude",
    "L2_editorial",
    "L3_clay",
    "L4_stripe",
    "L5_mintlify",
    "L6_miro",
    "L7_apple",
    "L8_blueprint",
    "L9_editorial_paper",
    "L10_comic_cream",
    "L11_mint_grid",
    "L12_sky_notebook",
    "L13_editorial_ivory",
    "L14_apricot_pop",
    "L15_lilac_studio",
    "L16_vox_sunburst",
}


def validate_episode(episode_dir: Path) -> tuple[list[str], list[str]]:
    errors: list[str] = []
    warnings: list[str] = []

    script_path = episode_dir / "script.json"
    if not script_path.exists():
        return [f"Missing script.json: {script_path}"], []

    data = json.loads(script_path.read_text(encoding="utf-8"))
    comp_id = data.get("compositionId", "OneTakeQuickstart")
    genre = data.get("genre")
    theme_id = data.get("lightThemeId")

    if theme_id and theme_id not in VALID_LIGHT_THEMES:
        errors.append(
            f"Invalid lightThemeId '{theme_id}'. Use one of L10_comic_cream..L16_vox_sunburst (or L1..L9)."
        )

    scenes = data.get("scenes", [])
    if not scenes:
        errors.append("script.json has no scenes.")
        return errors, warnings

    if comp_id == "FrameGlideUniversal":
        if not genre:
            warnings.append(
                "Missing top-level 'genre' ('github'|'news'|'knowledge'|'data'|'hook'|'story'). Defaulting to 'github'."
            )
            genre = "github"
        elif genre not in VALID_GENRES:
            errors.append(f"Invalid genre '{genre}'. Must be one of: {', '.join(sorted(VALID_GENRES))}")

        # Enforce GitHub 80% hero opener rule
        if genre == "github":
            first_tpl = scenes[0].get("template") or scenes[0].get("type")
            if first_tpl not in VALID_GENRES["github"]["allowed_openers"]:
                warnings.append(
                    f"[GitHub Rule] Scene 1 uses '{first_tpl}'. For GitHub episodes, open Scene 1 with "
                    f"'github_repo_tour' (80% full-stage screenshot) so viewers immediately see the real repo!"
                )

        for idx, sc in enumerate(scenes):
            sid = sc.get("id", f"scene_{idx+1}")
            tpl = sc.get("template") or sc.get("type")
            if not tpl:
                errors.append(f"Scene '{sid}' is missing 'template' (must pick from the 30 templates).")
            elif tpl not in ALL_30_TEMPLATES:
                close = difflib.get_close_matches(str(tpl), sorted(ALL_30_TEMPLATES), n=3)
                hint = f" Did you mean: {', '.join(close)}?" if close else ""
                errors.append(f"Scene '{sid}' has unknown template '{tpl}'.{hint}")

            sc_theme = sc.get("lightThemeId")
            if sc_theme and sc_theme not in VALID_LIGHT_THEMES:
                errors.append(f"Scene '{sid}' has invalid lightThemeId '{sc_theme}'.")

    # Universal asset & caption checks for ALL compositions
    for idx, sc in enumerate(scenes):
        sid = sc.get("id", f"scene_{idx+1}")
        img = sc.get("image")
        if img and not (episode_dir / "images" / img).exists():
            errors.append(f"Scene '{sid}' references missing image: images/{img}")
        clip = sc.get("clip")
        if clip and not (episode_dir / "clips" / clip).exists():
            errors.append(f"Scene '{sid}' references missing clip: clips/{clip}")

        captions = sc.get("captions") or []
        for ci, line in enumerate(captions):
            clean_len = len(str(line).replace("**", "").strip())
            if clean_len > 22:
                warnings.append(
                    f"Scene '{sid}' caption #{ci+1} is {clean_len} chars (recommend <= 18 chars for single-line mobile readability)."
                )

    return errors, warnings


def main() -> None:
    if len(sys.argv) < 2:
        print("Usage: python scripts/validate_script.py <episode_dir>")
        sys.exit(1)

    episode_dir = Path(sys.argv[1]).resolve()
    errors, warnings = validate_episode(episode_dir)

    print(f"[VALIDATE] Checked {episode_dir / 'script.json'}")
    for w in warnings:
        print(f"  [WARN]  {w}")
    for e in errors:
        print(f"  [ERROR] {e}")

    if errors:
        print(f"[VALIDATE] FAILED ({len(errors)} error(s), {len(warnings)} warning(s))")
        sys.exit(1)

    print(f"[VALIDATE] PASSED (0 errors, {len(warnings)} warning(s))")


if __name__ == "__main__":
    main()
