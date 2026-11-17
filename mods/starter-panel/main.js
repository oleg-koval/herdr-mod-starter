import { View, div } from "gpui-kit";
import { h_flex, v_flex } from "gpui-base";
import { agents, theme } from "herdr";
import { summarizeAgents } from "./domain/summary.js";

export default class StarterPanel extends View {
  render() {
    const colors = theme();
    return v_flex()
      .id("starter-panel")
      .size_full()
      .p(12)
      .gap(8)
      .bg(colors.background)
      .text_color(colors.foreground)
      .text_size(13)
      .child(div().text_size(14).child("Agent status"))
      .children(
        summarizeAgents(agents()).map(({ status, label, count }) =>
          h_flex()
            .id(status)
            .justify_between()
            .gap(12)
            .child(div().text_color(colors[status]).child(label))
            .child(div().child(String(count))),
        ),
      );
  }
}
