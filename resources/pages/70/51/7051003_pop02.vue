<template>
<v-container fluid v-resize="onResize">
    <v-dialog id="view_detail_02" max-width="1500" v-model="dialogIsShow"> 
      <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('view_detail_02') }}
         <v-spacer></v-spacer>
         <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
        <v-card-text class="pa-0">
          <v-container>   


            <v-row align="center" justify="space-between">
            
                <v-col cols="12">
                    <DataGridView select_mode="Single" ref="dataGrid" :max_height="600" 
                        sel_procedure="LG_SEL_7051003_01_2" 
                        :filter_paras="[
                            selectedWH,selectedDate,type_date,rowIndex,colIndex,p_option
                        ]" 
                        :header="headers" 
                        @onRowPrepared="onRowPrepared"
                        @setDataSource="onAfterLoad"  
                    />
                </v-col>
            </v-row>
        </v-container>   
        </v-card-text>
      </v-card>  
    </v-dialog> 
<GwLoading :visible="showLoading" />     
</v-container>
</template>

<script>


export default {
    layout: "default",
    middleware: "user",

    data() {        
        return {
            showLoading: false,
            dialogIsShow: false,
            wareHouseList: [],
            selectedWH: '',
            selectedDate: "",
            type_date: "AP_STOCK",
            rowIndex: "",
            colIndex: "",
            p_option: ""
        };
    },

    async created() {
        //await this.getWareHouseList()
    },

    
    computed: {
        user() {
            return this.$store.getters["auth/user"];
        },
        typedateList() {
            return [{
                    value: "AP_STOCK",
                    text: this.$t('settlement')
                },
                {
                    value: "IN_STOCK",
                    text: this.$t('occurrence')
                },
                {
                    value: "AP_TRANS",
                    text: this.$t('trans_date')
                }
            ]
        },
        limitHeight() {
            return Math.floor(this.formContainerHeight)
        },
        headers() {
            return [{
                    dataField: '',
                    caption: this.$t('item'),
                    allowEditing: false,
                    columns: [{
                            dataField: "ITEM_CODE",
                            caption: this.$t('item_code'),
                            allowEditing: false,
                            alignment: "right",
                            allowMerge: true,
                        },
                        {
                            dataField: "ITEM_NAME",
                            caption: this.$t('item_name'),
                            allowEditing: false,
                            alignment: "right",
                        }
                    ]
                },
                {
                    dataField: '',
                    caption: this.$t('type10'),
                    allowEditing: false,
                    columns: [{
                            dataField: "QTY_10",
                            caption: this.$t('qty_10'),
                            allowEditing: false,
                            alignment: "right",
                            dataType: 'number',
                            formatFloat: 0,
                            summaryType: 'sum'
                        },
                        {
                            dataField: "AMT_10",
                            caption: this.$t('amt_10'),
                            allowEditing: false,
                            alignment: "right",
                            dataType: 'number',
                            formatFloat: 0,
                            summaryType: 'sum'
                        }
                    ]
                },
                {
                    dataField: '',
                    caption: this.$t('type20'),
                    allowEditing: false,
                    columns: [{
                            dataField: "QTY_20",
                            caption: this.$t('qty_20'),
                            allowEditing: false,
                            alignment: "right",
                            dataType: 'number',
                            formatFloat: 0,
                            summaryType: 'sum'
                        },
                        {
                            dataField: "AMT_20",
                            caption: this.$t('amt_20'),
                            allowEditing: false,
                            alignment: "right",
                            dataType: 'number',
                            formatFloat: 0,
                            summaryType: 'sum'

                        }
                    ]
                },
                {
                    dataField: '',
                    caption: this.$t('type30'),
                    allowEditing: false,
                    columns: [{
                            dataField: "QTY_30",
                            caption: this.$t('qty_30'),
                            allowEditing: false,
                            alignment: "right",
                            dataType: 'number',
                            formatFloat: 0,
                            summaryType: 'sum'
                        },
                        {
                            dataField: "AMT_30",
                            caption: this.$t('amt_30'),
                            allowEditing: false,
                            alignment: "right",
                            dataType: 'number',
                            formatFloat: 0,
                            summaryType: 'sum'
                        }
                    ]
                },
                {
                    dataField: '',
                    caption: this.$t('total'),
                    allowEditing: false,
                    columns: [{
                            dataField: "QTY_TT",
                            caption: this.$t('qty_tt'),
                            allowEditing: false,
                            alignment: "right",
                            dataType: 'number',
                            formatFloat: 0,
                            summaryType: 'sum'
                        },
                        {
                            dataField: "AMT_TT",
                            caption: this.$t('amt_tt'),
                            allowEditing: false,
                            alignment: "right",
                            dataType: 'number',
                            formatFloat: 0,
                            summaryType: 'sum'
                        }
                    ]
                }
            ]
        }
    },

    watch: {
    dialogIsShow(val)
    {
      if (val)
      {
        this.$nextTick(() => {
            this.showLoading = true;
          this.$refs.dataGrid.loadData(); 
        });   
                
      }
      else
      {
          try{
              this.$refs.dataGrid.Clear(); 
          }
          catch
          {

          }
      }
    }
  },

    methods: {
        onAfterLoad()
        {
        this.showLoading = false;
        },    
        onRowPrepared(e) {
            if (e.rowType === "data") {
                e.rowElement.style.fontWeight = "bold";
            }
        },

        async getWareHouseList() {
            const dso = {
                type: "list",
                selpro: "LG_LST_5060060",
                para: ["WAREHOUSE", this.user.TCO_COMPANY_PK, this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            this.wareHouseList = result ? [...result] : []
            this.selectedWH = 335
        },

        async search() {
            this.showLoading = true;
            this.$refs.dataGrid.loadData();
        },

        async printReport() {
            let today = new Date();
            var param = [{
                P_DATE: this.selectedDate,
                P_DATE_TODAY: this._formatDate(today, "-"),
                P_DATE_D: this._formatDate(this.selectedDate, "-"),
            }, ];
            // File name use for save as file
            var file_nm = "rpt_7050001" + "_" + this.user.USER_ID + ".xlsx";

            //file js use for make excel: gsf20\app\Controllers\Http\report\70\50\rpt7050001.js
            var url_path = "/report/rpt7050001/rpt7050001_01";
            try {
                const result = await this.$axios.$get(url_path, {
                    responseType: "blob",
                    params: {
                        para: param,
                    },
                });
                this._ExcelSaveAs(result, file_nm);
            } catch (e) {
                this.showNotification("danger", e.message, "", 4000);
            }
        },
    },
};
</script>
