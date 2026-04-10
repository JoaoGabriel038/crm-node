dmx.config({
  "passwordres": {
    "query": [
      {
        "type": "text",
        "name": "token"
      }
    ]
  },
  "perfi": {
    "query": [
      {
        "type": "text",
        "name": "token"
      }
    ]
  },
  "app_chamados": {
    "flow2": {
      "meta": [
        {
          "name": "$param",
          "type": "object",
          "sub": [
            {
              "type": "text",
              "name": "id"
            }
          ]
        }
      ],
      "local": [
        {
          "name": "$param",
          "type": "object",
          "sub": [
            {
              "type": "text",
              "name": "id"
            }
          ]
        },
        {
          "name": "sc",
          "type": "object",
          "metaData": {
            "_get_inp_fld_0id": {
              "meta": null,
              "outputType": "text"
            }
          }
        }
      ]
    },
    "tableRepeat1": {
      "meta": [
        {
          "type": "number",
          "name": "id"
        },
        {
          "type": "datetime",
          "name": "created_at"
        },
        {
          "type": "datetime",
          "name": "updated_at"
        },
        {
          "type": "text",
          "name": "tittle"
        },
        {
          "type": "text",
          "name": "description"
        },
        {
          "type": "number",
          "name": "send_email"
        },
        {
          "type": "number",
          "name": "status"
        },
        {
          "type": "number",
          "name": "product_id"
        },
        {
          "type": "number",
          "name": "responsible_id"
        },
        {
          "type": "number",
          "name": "client_id"
        },
        {
          "type": "number",
          "name": "department_id"
        },
        {
          "type": "text",
          "name": "token"
        }
      ],
      "outputType": "array"
    },
    "flow1": {
      "meta": [
        {
          "name": "$param",
          "type": "object",
          "sub": [
            {
              "type": "text",
              "name": "id"
            }
          ]
        }
      ],
      "local": [
        {
          "name": "$param",
          "type": "object",
          "sub": [
            {
              "type": "text",
              "name": "id"
            }
          ]
        },
        {
          "sub": [
            {
              "name": "sc_delete_ticket",
              "type": "object",
              "metaData": {
                "_get_inp_fld_0id": {
                  "meta": null,
                  "outputType": "text"
                }
              }
            }
          ]
        }
      ]
    },
    "query": [
      {
        "type": "text",
        "name": "status"
      }
    ]
  },
  "gerenciar_chamado": {
    "query": [
      {
        "type": "text",
        "name": "token"
      }
    ]
  },
  "departamentos_chamados": {
    "tableProdutos": {
      "meta": [
        {
          "type": "number",
          "name": "id"
        },
        {
          "type": "text",
          "name": "name"
        }
      ],
      "outputType": "array"
    },
    "data_detail_crud_depart": {
      "meta": [
        {
          "name": "$index",
          "type": "number"
        },
        {
          "name": "$key",
          "type": "text"
        },
        {
          "name": "$value",
          "type": "object"
        },
        {
          "type": "number",
          "name": "id"
        },
        {
          "type": "text",
          "name": "name"
        }
      ],
      "outputType": "array"
    }
  },
  "status_chamados": {
    "data_detail_crud": {
      "meta": [
        {
          "name": "$index",
          "type": "number"
        },
        {
          "name": "$key",
          "type": "text"
        },
        {
          "name": "$value",
          "type": "object"
        },
        {
          "type": "number",
          "name": "id"
        },
        {
          "type": "text",
          "name": "name"
        }
      ],
      "outputType": "array"
    },
    "tableProdutos": {
      "meta": [
        {
          "type": "number",
          "name": "id"
        },
        {
          "type": "text",
          "name": "name"
        }
      ],
      "outputType": "array"
    }
  },
  "listar_tipos_users": {
    "tableProdutos": {
      "meta": [
        {
          "type": "number",
          "name": "id"
        },
        {
          "type": "text",
          "name": "name"
        },
        {
          "type": "number",
          "name": "permission_level"
        }
      ],
      "outputType": "array"
    }
  },
  "app_followups": {
    "query": [
      {
        "type": "text",
        "name": "token"
      }
    ]
  },
  "header": {
    "rep_notifications_top": {
      "meta": [
        {
          "type": "number",
          "name": "id"
        },
        {
          "type": "datetime",
          "name": "created_at"
        },
        {
          "type": "text",
          "name": "title"
        },
        {
          "type": "text",
          "name": "icon"
        },
        {
          "type": "text",
          "name": "url"
        },
        {
          "type": "text",
          "name": "status"
        },
        {
          "type": "number",
          "name": "user_id"
        },
        {
          "type": "number",
          "name": "ticket_id"
        },
        {
          "type": "text",
          "name": "token"
        }
      ],
      "outputType": "array"
    },
    "repeat1": {
      "meta": [
        {
          "type": "number",
          "name": "id"
        },
        {
          "type": "datetime",
          "name": "created_at"
        },
        {
          "type": "text",
          "name": "title"
        },
        {
          "type": "text",
          "name": "icon"
        },
        {
          "type": "text",
          "name": "url"
        },
        {
          "type": "text",
          "name": "status"
        },
        {
          "type": "number",
          "name": "user_id"
        },
        {
          "type": "number",
          "name": "ticket_id"
        },
        {
          "type": "text",
          "name": "token"
        }
      ],
      "outputType": "array"
    },
    "query": [
      {
        "type": "array",
        "name": "data"
      },
      {
        "type": "object",
        "name": "headers"
      }
    ]
  },
  "dashboard": {
    "rep_cards": {
      "meta": [
        {
          "name": "status_id",
          "type": "number"
        },
        {
          "name": "status_name",
          "type": "text"
        },
        {
          "name": "tickets_by_status_id",
          "type": "object",
          "sub": [
            {
              "name": "offset",
              "type": "number"
            },
            {
              "name": "limit",
              "type": "number"
            },
            {
              "name": "total",
              "type": "number"
            },
            {
              "name": "page",
              "type": "object",
              "sub": [
                {
                  "name": "offset",
                  "type": "object",
                  "sub": [
                    {
                      "name": "first",
                      "type": "number"
                    },
                    {
                      "name": "prev",
                      "type": "number"
                    },
                    {
                      "name": "next",
                      "type": "number"
                    },
                    {
                      "name": "last",
                      "type": "number"
                    }
                  ]
                },
                {
                  "name": "current",
                  "type": "number"
                },
                {
                  "name": "total",
                  "type": "number"
                }
              ]
            },
            {
              "name": "data",
              "type": "array",
              "sub": [
                {
                  "type": "number",
                  "name": "id"
                },
                {
                  "type": "datetime",
                  "name": "created_at"
                },
                {
                  "type": "datetime",
                  "name": "updated_at"
                },
                {
                  "type": "text",
                  "name": "tittle"
                },
                {
                  "type": "text",
                  "name": "description"
                },
                {
                  "type": "number",
                  "name": "send_email"
                },
                {
                  "type": "number",
                  "name": "status"
                },
                {
                  "type": "number",
                  "name": "product_id"
                },
                {
                  "type": "number",
                  "name": "responsible_id"
                },
                {
                  "type": "number",
                  "name": "client_id"
                },
                {
                  "type": "number",
                  "name": "department_id"
                },
                {
                  "type": "text",
                  "name": "token"
                }
              ]
            }
          ]
        }
      ],
      "outputType": "array"
    }
  },
  "listar": {
    "query": [
      {
        "type": "array",
        "name": "data"
      },
      {
        "type": "object",
        "name": "headers"
      }
    ]
  }
});
