{
  "version": "2.0.0",
  "timestamp": "2026-12-10T00:00:00.000Z",
  "startPoint": {
    "x": 55.6,
    "y": 7.7,
    "headingDeg": 90,
    "locked": false
  },
  "lines": [
    {
      "kind": "atomic",
      "id": "line-drag-to-garden",
      "endPoint": {
        "x": 11.5,
        "y": 22.1
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 90,
        "endDeg": 270
      },
      "color": "#4e79a7",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "name": "to GARDEN_STAGING"
    },
    {
      "kind": "atomic",
      "id": "line-drag-to-left",
      "endPoint": {
        "x": 61.4,
        "y": 120.45
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 270,
        "endDeg": 268.9
      },
      "color": "#f28e2b",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "name": "GARDEN to LEFT_AUTO_HIVE (crosses to the left end by 9 s)"
    },
    {
      "kind": "atomic",
      "id": "line-drag-to-staged",
      "endPoint": {
        "x": 62.3,
        "y": 128.5
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 268.9,
        "endDeg": 90
      },
      "color": "#e15759",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "name": "to the partner's 4 POLLEN against the scoring-table wall"
    },
    {
      "kind": "atomic",
      "id": "line-drag-to-sflower",
      "endPoint": {
        "x": 47.2,
        "y": 119.3
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 90,
        "endDeg": 90
      },
      "color": "#76b7b2",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "name": "to SCORING_FLOWER_STAGING"
    },
    {
      "kind": "atomic",
      "id": "line-drag-to-offset",
      "endPoint": {
        "x": 40.7,
        "y": 121.1
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 90,
        "endDeg": 298.7
      },
      "color": "#59a14f",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "name": "to LEFT_AUTO_OFFSET (alliance-wall side of the FLOWER)"
    },
    {
      "kind": "atomic",
      "id": "line-drag-to-wflower",
      "endPoint": {
        "x": 23.1,
        "y": 47.2
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 298.7,
        "endDeg": 180
      },
      "color": "#b07aa1",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "name": "down the alliance-wall side to WALL_FLOWER_STAGING"
    }
  ],
  "shapes": [
    {
      "id": "biobuzz-red-hive",
      "name": "Red HIVE",
      "vertices": [
        {
          "x": 46,
          "y": 50
        },
        {
          "x": 48.6,
          "y": 50
        },
        {
          "x": 48.6,
          "y": 91.4
        },
        {
          "x": 46,
          "y": 91.4
        }
      ],
      "color": "#dc2626",
      "fillColor": "#ff6b6b"
    },
    {
      "id": "biobuzz-blue-hive",
      "name": "Blue HIVE",
      "vertices": [
        {
          "x": 96.5,
          "y": 91.4
        },
        {
          "x": 93.9,
          "y": 91.4
        },
        {
          "x": 93.9,
          "y": 50
        },
        {
          "x": 96.5,
          "y": 50
        }
      ],
      "color": "#2563eb",
      "fillColor": "#60a5fa"
    },
    {
      "id": "biobuzz-flower-top",
      "name": "Scoring-Side FLOWER",
      "vertices": [
        {
          "x": 43.4,
          "y": 141.5
        },
        {
          "x": 50.1,
          "y": 141.5
        },
        {
          "x": 50.1,
          "y": 139.4
        },
        {
          "x": 46.75,
          "y": 137.7
        },
        {
          "x": 43.4,
          "y": 139.4
        }
      ],
      "color": "#dc2626",
      "fillColor": "#ff6b6b"
    },
    {
      "id": "biobuzz-flower-right",
      "name": "Blue Alliance FLOWER",
      "vertices": [
        {
          "x": 141.5,
          "y": 98.1
        },
        {
          "x": 139.4,
          "y": 98.1
        },
        {
          "x": 137.7,
          "y": 94.75
        },
        {
          "x": 139.4,
          "y": 91.4
        },
        {
          "x": 141.5,
          "y": 91.4
        }
      ],
      "color": "#2563eb",
      "fillColor": "#60a5fa"
    },
    {
      "id": "biobuzz-flower-bottom",
      "name": "Audience-Side FLOWER",
      "vertices": [
        {
          "x": 91.15,
          "y": 0
        },
        {
          "x": 97.8,
          "y": 0
        },
        {
          "x": 97.8,
          "y": 2.1
        },
        {
          "x": 94.5,
          "y": 3.8
        },
        {
          "x": 91.15,
          "y": 2.1
        }
      ],
      "color": "#2563eb",
      "fillColor": "#60a5fa"
    },
    {
      "id": "biobuzz-flower-left",
      "name": "Red Alliance FLOWER",
      "vertices": [
        {
          "x": 0,
          "y": 50.35
        },
        {
          "x": 2.1,
          "y": 50.35
        },
        {
          "x": 3.8,
          "y": 47
        },
        {
          "x": 2.1,
          "y": 43.65
        },
        {
          "x": 0,
          "y": 43.65
        }
      ],
      "color": "#dc2626",
      "fillColor": "#ff6b6b"
    }
  ],
  "sequence": [
    {
      "kind": "path",
      "lineId": "line-drag-to-garden"
    },
    {
      "kind": "path",
      "lineId": "line-drag-to-left"
    },
    {
      "kind": "path",
      "lineId": "line-drag-to-staged"
    },
    {
      "kind": "path",
      "lineId": "line-drag-to-sflower"
    },
    {
      "kind": "path",
      "lineId": "line-drag-to-offset"
    },
    {
      "kind": "path",
      "lineId": "line-drag-to-wflower"
    }
  ],
  "fieldPoints": [],
  "robot": {
    "forwardVelocity": 75,
    "strafeVelocity": 65,
    "aVelocity": 3.141592653589793,
    "kFriction": 0.1,
    "rLength": 15.44,
    "rWidth": 16,
    "rForward": 0,
    "safetyMargin": 1,
    "maxAcceleration": 50,
    "maxDeceleration": 50,
    "features": [
      {
        "name": "FLOWER poker",
        "length": 1.5,
        "width": 1.5,
        "forward": 8.5,
        "left": 0,
        "collides": true
      }
    ]
  },
  "activePaths": [],
  "auto": {
    "version": 1,
    "drawnFor": "RED",
    "registry": {
      "actions": [
        "GardenGather",
        "LaunchAll",
        "LaunchAllAimed",
        "LaunchOne",
        "PickFlower",
        "SpinUp"
      ],
      "conditions": [
        "Empty",
        "IntakeFull",
        "LeftCellUp",
        "RightCellUp",
        "Tip",
        "CameraBlind",
        "CellUp"
      ],
      "events": [
        "Tip"
      ],
      "typicalS": {
        "LaunchAll": 2,
        "PickFlower": 4.5,
        "GardenGather": 6,
        "LaunchOne": 0.5,
        "SpinUp": 0.1,
        "LaunchAllAimed": 2
      }
    },
    "points": {
      "RIGHT_START": [
        55.6,
        7.7,
        90
      ],
      "GARDEN_STAGING": [
        11.5,
        22.1,
        270
      ],
      "LEFT_AUTO_HIVE": [
        61.4,
        120.45,
        268.9
      ],
      "DRAGATRONS_STAGED_POLLEN": [
        62.3,
        128.5,
        90
      ],
      "SCORING_FLOWER_STAGING": [
        47.2,
        119.3,
        90
      ],
      "LEFT_AUTO_OFFSET": [
        40.7,
        121.1,
        298.7
      ],
      "WALL_FLOWER_STAGING": [
        23.1,
        47.2,
        180
      ]
    },
    "pathEnds": {
      "line-drag-to-garden": "GARDEN_STAGING",
      "line-drag-to-left": "LEFT_AUTO_HIVE",
      "line-drag-to-staged": "DRAGATRONS_STAGED_POLLEN",
      "line-drag-to-sflower": "SCORING_FLOWER_STAGING",
      "line-drag-to-offset": "LEFT_AUTO_OFFSET",
      "line-drag-to-wflower": "WALL_FLOWER_STAGING"
    },
    "cards": [
      {
        "id": "c-drag-spin",
        "kind": "action",
        "name": "SpinUp"
      },
      {
        "id": "c-drag-v1",
        "kind": "action",
        "name": "LaunchAll"
      },
      {
        "id": "c-drag-p-to-garden",
        "kind": "path",
        "lineId": "line-drag-to-garden",
        "park": false
      },
      {
        "id": "c-drag-garden",
        "kind": "action",
        "name": "GardenGather",
        "timeoutS": 3
      },
      {
        "id": "c-drag-p-to-left",
        "kind": "path",
        "lineId": "line-drag-to-left",
        "park": false
      },
      {
        "id": "c-drag-v2",
        "kind": "action",
        "name": "LaunchAll"
      },
      {
        "id": "c-drag-p-to-staged",
        "kind": "path",
        "lineId": "line-drag-to-staged",
        "park": false
      },
      {
        "id": "c-drag-staged",
        "kind": "firstOf",
        "label": "Pushes into the partner's 4 POLLEN, about 2 s (M-3: did not quite reach them)",
        "rows": [
          {
            "when": [
              "IntakeFull"
            ],
            "cards": []
          },
          {
            "afterMs": 2000,
            "cards": []
          }
        ]
      },
      {
        "id": "c-drag-p-to-sflower",
        "kind": "path",
        "lineId": "line-drag-to-sflower",
        "park": false
      },
      {
        "id": "c-drag-sflower",
        "kind": "action",
        "name": "PickFlower",
        "timeoutS": 3
      },
      {
        "id": "c-drag-p-to-offset",
        "kind": "path",
        "lineId": "line-drag-to-offset",
        "park": false
      },
      {
        "id": "c-drag-v3",
        "kind": "action",
        "name": "LaunchAll"
      },
      {
        "id": "c-drag-p-to-wflower",
        "kind": "path",
        "lineId": "line-drag-to-wflower",
        "park": false
      },
      {
        "id": "c-drag-wflower",
        "kind": "action",
        "name": "PickFlower",
        "timeoutS": 3
      },
      {
        "id": "c-drag-wait",
        "kind": "firstOf",
        "label": "Waits at the WALL FLOWER for the RIGHT CELL (M-3: it never came up; sat to the end, no park)",
        "rows": [
          {
            "when": [
              "RightCellUp"
            ],
            "cards": [
              {
                "id": "c-drag-v4",
                "kind": "action",
                "name": "LaunchAllAimed"
              }
            ]
          },
          {
            "afterMs": 7000,
            "cards": []
          }
        ]
      }
    ],
    "startAt": "RIGHT_START",
    "exportName": "Partner-Dragatrons"
  }
}