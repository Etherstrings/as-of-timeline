# As-of Timeline

Replay late arrivals, score corrections and withdrawals against a match clock. Only records received by that instant enter the snapshot.

**[Open the demo](https://etherstrings.github.io/as-of-timeline/#lang=en)** · [中文演示](https://etherstrings.github.io/as-of-timeline/) · [All projects](https://etherstrings.github.io/engineering-replays/#lang=en)

拖动比赛时钟，观察迟到消息、比分修正和撤回。每一步只采用当时已经收到的信息。

![What was actually known at that moment?](preview.png)

## Run locally

Open **index.html** in a modern browser, or use Node.js 24 with no package installation.

```sh
node run.mjs examples/1.json
node --test
```

## Event contract

Use a unique ID, a topic and a text payload per event. Supply a full ISO 8601 timestamp including Z or a numeric offset for both occurred and seen. A null text retracts a topic. For equal seen instants, later input positions win. A cutoff includes the instant itself. The export contains visible and historical records up to that point, never the later message bodies. The local input and the range slider are designed for retrospective review and are not an access-control boundary.

示例同时使用北京时间和 UTC。比分在 10 点 02 分被修正，10 点 04 分才收到通知。把时钟拖回 10 点 03 分，旧比分仍然有效。滑块显示 UTC 与北京时间。

## Inputs and limits

Provide zoned occurred and seen timestamps. Latest arrival per topic wins. A null text retracts a message. The source file still contains future events.

occurred 是事件发生时间，seen 是首次获知时间。两者必须带时区。以接收时间决定可见性，同一话题的最新到达版本覆盖早期版本。

The browser processes imported data on your device. Check identifiers and free text before sharing exports. Each sample uses invented data unless a source is explicitly linked. The CLI reads one JSON file (up to 8 MB). Invalid input exits 2. With `--strict` a report with `review: true` exits 1.

## Development

Edit the core in [analyze.mjs](analyze.mjs) and the presentation in [view.js](view.js). Run `node rebuild.mjs` and `node --test` before publishing. The rebuild packs the core, interface, and fixtures into the local page. Keep personal data out of the example files.
