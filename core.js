// Each choice changes trust, the available evidence, or both.
export const scenes = {
  start: [
    "23:12",
    "潮线以下|Below the tide",
    "电台守夜人，今晚是你最后一次值班。明早，白礁岛将被淹没。旧频率里，传来母亲十七年前录下的一句话。|Your last watch at the island radio station. By dawn the reservoir will swallow White Reef. On a dead frequency, you hear a line your mother recorded seventeen years ago.",
    "第三声钟响之前，别让他们把我们的名字写进海里。|Before the third bell, keep our names out of the sea.",
    "母亲的声音|Mother’s voice",
    [
      ["让船长叶岚听原带|Play the tape to Captain Ye", "boat", 1, 0, "tape"],
      [
        "把频率报给档案员纪川|Send the frequency to Archivist Ji",
        "desk",
        0,
        1,
        "signal",
      ],
    ],
  ],
  boat: [
    "23:25",
    "借来的船|A borrowed boat",
    "叶岚扯下最后一面渡船时刻表。背面有一行小字，写着那年撤离时多上船的六个人。她指着最末那个字。|Ye peels off the last ferry timetable. Six extra passengers are penciled on the back. She points to the last name.",
    "是我爸。他们说他逃了，可他把船开回来了。|My father. They said he ran. He brought the boat back.",
    "叶岚|Ye",
    [
      ["请她讲完，把证词录下来|Record her full account", "bell", 1, 0, "voice"],
      [
        "把时刻表送给纪川核对|Take the timetable to Ji",
        "ledger",
        -1,
        1,
        "list",
      ],
    ],
  ],
  desk: [
    "23:27",
    "缺页|The missing page",
    "纪川在夜班簿上找到一处装订孔。缺失的那页，被人叠成纸船，塞在收音机里。船底有一枚指印。|Ji finds two empty staple holes in the night log. The missing page is folded into a paper boat inside the radio. A thumbprint stains the hull.",
    "你母亲没签字。她的手一直揣在口袋里，攥着六张湿船票。|Your mother never signed. She kept her hands in her pockets, holding six wet tickets.",
    "纪川|Ji",
    [
      [
        "展开纸船，抄下背面的名单|Unfold the boat and copy the names",
        "ledger",
        0,
        1,
        "list",
      ],
      [
        "请叶岚辨认纸船上的指印|Ask Ye to identify the print",
        "bell",
        1,
        -1,
        "print",
      ],
    ],
  ],
  ledger: [
    "23:42",
    "两份名单|Two lists",
    "第一声钟响。正本上写着「无人滞留」。六个名字却和早已注销的电台呼号一一对应。码头有人推门进来。|The first bell. The official ledger says nobody was left behind. Each of the six names matches a retired radio call sign. Someone steps in from the pier.",
    "我可以给你盖章。但你得决定，要把谁的故事一起封进去。|I can stamp it. Decide whose story gets sealed inside.",
    "纪川|Ji",
    [
      [
        "请纪川签章，保留原记录|Have Ji certify the record",
        "air",
        0,
        1,
        "seal",
      ],
      [
        "拿名单去码头，和叶岚一起读|Read the names on the pier with Ye",
        "air",
        1,
        0,
        "voice",
      ],
    ],
  ],
  bell: [
    "23:46",
    "钟房里的海|A sea of bells",
    "钟下压着一盒空磁带，标签是你的名字。你按下录音键，叶岚却挡住了话筒。|An empty cassette under the bell bears your name. You press Record. Ye puts a hand over the microphone.",
    "录我可以。别把没答应的人也录进去。|You can record me. Leave the others out unless they agree.",
    "叶岚|Ye",
    [
      [
        "录下她的独白，隐去其他名字|Record her voice without the other names",
        "air",
        1,
        0,
        "voice",
      ],
      [
        "请纪川把呼号与纸质记录核对|Ask Ji to match the call signs to the log",
        "air",
        0,
        1,
        "list",
      ],
    ],
  ],
  air: [
    "23:58",
    "最后两分钟|Two minutes left",
    "第二声钟响。电台还剩两分钟电量。天线上落满了白色的小飞蛾。你第一次发现，它们的翅膀也会发出纸张翻动的声音。|The second bell. Two minutes of battery remain. White moths settle on the aerial. For the first time you notice their wings sound like turning pages.",
    "白礁台，请选择最后一段播报。|White Reef, choose your last transmission.",
    "自动报时器|Station clock",
    [
      [
        "播出叶岚同意公开的片段|Broadcast Ye’s approved account",
        "voiceEnd",
        0,
        0,
        "",
      ],
      [
        "封存原件，提交更正记录|Seal the originals and file a correction",
        "fileEnd",
        0,
        0,
        "",
      ],
      [
        "用两个声道同步播出证词与更正|Broadcast testimony and correction together",
        "both",
        0,
        0,
        "",
      ],
    ],
  ],
};
export const endings = {
  chorus: [
    "双声道|In stereo",
    "一边是叶岚的声音，一边是纪川念出的更正。第三声钟响时，六台已经注销的电台依次回了一声「收到」。|Ye speaks in one channel. Ji reads the correction in the other. At the third bell, six retired stations answer, one by one. Received.",
  ],
  oral: [
    "靠岸|Landfall",
    "渡船靠岸时，整船人都在哼叶岚父亲那年唱的歌。档案里仍然缺一页，岛上的孩子却知道那条船回来过。|At the pier, everyone hums the song Ye’s father sang that night. The file still lacks a page. The children know the ferry returned.",
  ],
  record: [
    "纸上灯塔|A paper lighthouse",
    "纪川把六个呼号写回了原册。多年以后，你在一间小图书馆里找到那页纸。折痕还在，船头朝北。|Ji restores six call signs to the ledger. Years later, in a small library, you find the page. The folds remain. The bow still points north.",
  ],
  quiet: [
    "留白|Dead air",
    "没有足够的证词或签章。你没有替别人发言。最后的录音里，只有水漫过第一级台阶的声音。|There is no permission to speak or evidence to file. You let the tape run. Water touches the first step.",
  ],
};
export const clues = {
  tape: "原带|Tape",
  signal: "频率|Signal",
  list: "名单|Names",
  seal: "签章|Seal",
  print: "指印|Print",
  voice: "口述授权|Consent",
};
export function replay(path) {
  let id = "start",
    ye = 0,
    ji = 0,
    items = new Set(),
    log = [];
  for (let i of path) {
    const option = scenes[id]?.[5][i];
    if (!option || !Number.isInteger(i)) throw Error("Invalid path");
    let [label, next, y, j, clue] = option;
    if (
      next === "both" &&
      !(items.has("voice") && items.has("list") && ye > 0 && ji > 0)
    )
      throw Error("Missing evidence");
    log.push({ scene: id, choice: i, label, y, j });
    ye += y;
    ji += j;
    if (clue) items.add(clue);
    id =
      next === "both"
        ? "chorus"
        : next === "voiceEnd"
          ? items.has("voice") && ye > 0
            ? "oral"
            : "quiet"
          : next === "fileEnd"
            ? items.has("list") && ji > 0
              ? "record"
              : "quiet"
            : next;
  }
  return {
    id,
    ye,
    ji,
    items: [...items],
    log,
    both: items.has("voice") && items.has("list") && ye > 0 && ji > 0,
  };
}
