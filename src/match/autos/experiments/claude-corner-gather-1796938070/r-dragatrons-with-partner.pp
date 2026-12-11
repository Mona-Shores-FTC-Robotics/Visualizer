{
  "version": "2.0.0",
  "timestamp": "2026-12-10T00:00:00.000Z",
  "startPoint": {
    "x": 55.6,
    "y": 7.7,
    "locked": false,
    "headingDeg": 90
  },
  "lines": [
    {
      "id": "l-garden",
      "color": "#4e79a7",
      "name": "RIGHT_START to SOLO_GARDEN_WALL (the GARDEN)",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 7.0,
        "y": 20.5
      },
      "controlPoints": [
        {
          "x": 40,
          "y": 24
        },
        {
          "x": 20,
          "y": 24
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 90,
        "endDeg": 270
      }
    },
    {
      "id": "l-up",
      "color": "#4e79a7",
      "name": "GARDEN up the outer lane to DRAG_LEFT_SHOT, back by the scoring-table wall (as seen at Midland)",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 34,
        "y": 128.5
      },
      "controlPoints": [
        {
          "x": 18,
          "y": 20
        },
        {
          "x": 30,
          "y": 34
        },
        {
          "x": 32,
          "y": 70
        },
        {
          "x": 32,
          "y": 112
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 270,
        "endDeg": 315
      }
    },
    {
      "id": "l-park-drag",
      "color": "#4e79a7",
      "name": "DRAG_LEFT_SHOT to RIGHT_PARK (LEFT never came up)",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 96.0
      },
      "controlPoints": [
        {
          "x": 30,
          "y": 112
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 315,
        "endDeg": 360
      }
    },
    {
      "id": "link-drag-a",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 34,
        "y": 128.5
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 315
      }
    },
    {
      "id": "l-sflower-direct",
      "color": "#4e79a7",
      "name": "DRAG_LEFT_SHOT into the SCORING FLOWER",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 47.2,
        "y": 119.3
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 315,
        "endDeg": 90
      }
    },
    {
      "id": "l-park-sf",
      "color": "#4e79a7",
      "name": "SCORING FLOWER west, then down the wall to RIGHT_PARK",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 96.0
      },
      "controlPoints": [
        {
          "x": 30,
          "y": 119
        },
        {
          "x": 20,
          "y": 112
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 90,
        "endDeg": 0
      }
    },
    {
      "id": "link-drag-b",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 47.2,
        "y": 119.3
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 90
      }
    },
    {
      "id": "l-back-left",
      "color": "#4e79a7",
      "name": "back out of the SCORING FLOWER to LEFT_AUTO_OFFSET, turned to face LEFT",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 40.7,
        "y": 121.1
      },
      "controlPoints": [],
      "heading": {
        "type": "linear",
        "startDeg": 90,
        "endDeg": 298.7
      }
    },
    {
      "id": "l-park-left",
      "color": "#4e79a7",
      "name": "LEFT_AUTO_OFFSET to RIGHT_PARK_WALL",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 96.0
      },
      "controlPoints": [
        {
          "x": 34,
          "y": 100
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 298.7,
        "endDeg": 0
      }
    },
    {
      "id": "link-drag-c",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 40.7,
        "y": 121.1
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 298.7
      }
    },
    {
      "id": "l-to-right",
      "color": "#4e79a7",
      "name": "LEFT_AUTO_OFFSET down the outer lane to RIGHT_AUTO_OFFSET",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 32.1,
        "y": 16.4
      },
      "controlPoints": [
        {
          "x": 30,
          "y": 100
        },
        {
          "x": 30,
          "y": 60
        },
        {
          "x": 30,
          "y": 32
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 298.7,
        "endDeg": 61
      }
    },
    {
      "id": "l-park-off",
      "color": "#4e79a7",
      "name": "RIGHT_AUTO_OFFSET to RIGHT_PARK",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 14.5,
        "y": 96.0
      },
      "controlPoints": [
        {
          "x": 28,
          "y": 48
        },
        {
          "x": 24,
          "y": 74
        }
      ],
      "heading": {
        "type": "linear",
        "startDeg": 61,
        "endDeg": 0
      }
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
      "lineId": "l-garden"
    },
    {
      "kind": "path",
      "lineId": "l-up"
    },
    {
      "kind": "path",
      "lineId": "l-park-drag"
    },
    {
      "kind": "path",
      "lineId": "link-drag-a"
    },
    {
      "kind": "path",
      "lineId": "l-sflower-direct"
    },
    {
      "kind": "path",
      "lineId": "l-park-sf"
    },
    {
      "kind": "path",
      "lineId": "link-drag-b"
    },
    {
      "kind": "path",
      "lineId": "l-back-left"
    },
    {
      "kind": "path",
      "lineId": "l-park-left"
    },
    {
      "kind": "path",
      "lineId": "link-drag-c"
    },
    {
      "kind": "path",
      "lineId": "l-to-right"
    },
    {
      "kind": "path",
      "lineId": "l-park-off"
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
    "maxVelocity": 50,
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
        "LaunchAll",
        "PickFlower",
        "GardenGather",
        "LaunchOne",
        "SpinUp",
        "LaunchAllAimed",
        "LaunchOneAimed",
        "CatchNectar",
        "CallNectar",
        "PickFlowerLaunch",
        "CornerGather"
      ],
      "conditions": [
        "Empty",
        "IntakeFull",
        "LeftCellUp",
        "RightCellUp",
        "Tip",
        "CameraBlind",
        "CellUp",
        "CellLastSeenUp",
        "Always",
        "NectarIn",
        "SuperPickAll"
      ],
      "events": [
        "Tip"
      ],
      "typicalS": {
        "LaunchAll": 2.5,
        "PickFlower": 4,
        "GardenGather": 3,
        "LaunchOne": 0.5,
        "SpinUp": 0.1,
        "LaunchAllAimed": 2.5,
        "LaunchOneAimed": 1.2,
        "CatchNectar": 0.6,
        "CallNectar": 0.1,
        "CornerGather": 3.0
      }
    },
    "points": {
      "RIGHT_START": [
        55.6,
        7.7,
        90
      ],
      "SOLO_GARDEN_WALL": [
        7.0,
        20.5,
        270
      ],
      "LEFT_AUTO_OFFSET": [
        40.7,
        121.1,
        298.7
      ],
      "SCORING_FLOWER_STAGING": [
        47.2,
        119.3,
        90
      ],
      "RIGHT_PARK": [
        14.5,
        96.0,
        0
      ],
      "RIGHT_AUTO_OFFSET": [
        32.1,
        16.4,
        61
      ],
      "DRAG_LEFT_SHOT": [
        34,
        128.5,
        315
      ]
    },
    "pathEnds": {
      "l-garden": "SOLO_GARDEN_WALL",
      "l-up": "DRAG_LEFT_SHOT",
      "l-park-left": "RIGHT_PARK",
      "l-sflower-direct": "SCORING_FLOWER_STAGING",
      "l-park-sf": "RIGHT_PARK",
      "l-back-left": "LEFT_AUTO_OFFSET",
      "l-to-right": "RIGHT_AUTO_OFFSET",
      "l-park-off": "RIGHT_PARK",
      "l-park-drag": "RIGHT_PARK"
    },
    "cards": [
      {
        "id": "c-a1",
        "kind": "action",
        "name": "SpinUp"
      },
      {
        "id": "c-a2",
        "kind": "action",
        "name": "LaunchAllAimed"
      },
      {
        "id": "c-l-garden",
        "kind": "path",
        "lineId": "l-garden",
        "park": false
      },
      {
        "id": "c-a3",
        "kind": "action",
        "name": "GardenGather",
        "timeoutS": 5.5
      },
      {
        "id": "c-l-up",
        "kind": "path",
        "lineId": "l-up",
        "park": false
      },
      {
        "id": "c-f-left",
        "kind": "firstOf",
        "label": "LEFT up? (TIP: the GARDEN load at LEFT)",
        "rows": [
          {
            "when": [
              "CellUp"
            ],
            "cards": [
              {
                "id": "c-a4",
                "kind": "action",
                "name": "LaunchAllAimed"
              },
              {
                "id": "c-l-sflower",
                "kind": "path",
                "lineId": "l-sflower-direct",
                "park": false
              },
              {
                "id": "c-a5",
                "kind": "action",
                "name": "PickFlower",
                "timeoutS": 4.5
              },
              {
                "id": "c-back",
                "kind": "path",
                "lineId": "l-back-left",
                "park": false
              },
              {
                "id": "c-f-left2",
                "kind": "firstOf",
                "label": "LEFT still up? (the FLOWER load at LEFT, else at RIGHT)",
                "rows": [
                  {
                    "when": [
                      "CellUp"
                    ],
                    "cards": [
                      {
                        "id": "c-a6",
                        "kind": "action",
                        "name": "LaunchAllAimed"
                      },
                      {
                        "id": "c-park-left-yes",
                        "kind": "path",
                        "lineId": "l-park-left",
                        "park": true
                      }
                    ]
                  },
                  {
                    "afterMs": 750,
                    "cards": [
                      {
                        "id": "c-to-right",
                        "kind": "path",
                        "lineId": "l-to-right",
                        "park": false
                      },
                      {
                        "id": "c-f-right",
                        "kind": "firstOf",
                        "label": "RIGHT up? (the FLOWER load at RIGHT from RIGHT_AUTO_OFFSET)",
                        "rows": [
                          {
                            "when": [
                              "RightCellUp"
                            ],
                            "cards": [
                              {
                                "id": "c-a7",
                                "kind": "action",
                                "name": "LaunchAllAimed"
                              },
                              {
                                "id": "c-park-off-yes",
                                "kind": "path",
                                "lineId": "l-park-off",
                                "park": true
                              }
                            ]
                          },
                          {
                            "afterMs": 750,
                            "cards": [
                              {
                                "id": "c-park-off-no",
                                "kind": "path",
                                "lineId": "l-park-off",
                                "park": true
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "afterMs": 750,
            "cards": [
              {
                "id": "c-l-park-left",
                "kind": "path",
                "lineId": "l-park-drag",
                "park": true
              }
            ]
          }
        ]
      }
    ],
    "startAt": "RIGHT_START",
    "teamSpots": [
      "LEFT_AUTO_OFFSET",
      "RIGHT_AUTO_OFFSET",
      "RIGHT_PARK",
      "RIGHT_START",
      "SCORING_FLOWER_STAGING"
    ],
    "exportName": "R-DragatronsWithPartner",
    "parkFrom": {
      "c-l-up": "l-park-drag",
      "c-l-sflower": "l-park-sf",
      "c-back": "l-park-left",
      "c-to-right": "l-park-off"
    },
    "linkPaths": [
      "link-drag-a",
      "link-drag-b",
      "link-drag-c"
    ]
  }
}