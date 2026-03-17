<template>
<v-container fluid v-resize="onResize">
    <v-row align="center" justify="space-between">
        <v-col cols="2">
            <BaseSelect :label="$t('warehouse')" v-model="selectedWH" :lstData="wareHouseList" item-value="CODEKEY" item-text="CODEDESC" />
        </v-col>        
        <v-col cols="2">
            <BaseDatePicker v-model="selectedDate" default :label="$t('sales_date')" />
        </v-col>
        <v-col cols="4">
            <GwRadioGroup slot="8" row :items="optionList" v-model="p_option" />
        </v-col>
        <v-col cols="4">
            <div class="d-flex align-center justify-end">
                <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="search"  />
            </div>
        </v-col>

        <v-col cols="12">
            <DataGridView select_mode="Single" ref="dataGrid" :max_height="600" sel_procedure="LG_SEL_BISC10060_NJ" :filter_paras="[selectedWH,selectedDate,p_option]" :header="headers" 
            @onRowPrepared="onRowPrepared" 
             @setDataSource="onAfterLoad"
             />
        </v-col>
    </v-row>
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
            wareHouseList: [],
            selectedWH: '',
            selectedDate: "",
            type_date: "AP_STOCK",
            p_option: "1"   
        };
    },

    async created() {
        await this.getWareHouseList()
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
        optionList() {
            return [{
                    value: "1",
                    text: this.$t('excluded_booking_qty')
                },
                {
                    value: "2",
                    text: this.$t('included_booking_qty')
                },
               
            ]
        },
        limitHeight() {
            return Math.floor(this.formContainerHeight)
        },
        headers() {
            return [{
                    dataField: '',
                    caption: this.$t('type'),
                    allowEditing: false,
                    columns: [{
                            dataField: "TR_TYPE",
                            caption: this.$t('tr_type'),
                            allowEditing: false,
                            alignment: "right",
                            allowMerge: true,
                        },
                        {
                            dataField: "TR_DATE",
                            caption: this.$t('tr_date'),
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
                        },
                        {
                            dataField: "AMT_10",
                            caption: this.$t('amt_10'),
                            allowEditing: false,
                            alignment: "right",
                            dataType: 'number',
                            formatFloat: 0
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
                            formatFloat: 0
                        },
                        {
                            dataField: "AMT_20",
                            caption: this.$t('amt_20'),
                            allowEditing: false,
                            alignment: "right",
                            dataType: 'number',
                            formatFloat: 0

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
                            formatFloat: 0
                        },
                        {
                            dataField: "AMT_30",
                            caption: this.$t('amt_30'),
                            allowEditing: false,
                            alignment: "right",
                            dataType: 'number',
                            formatFloat: 0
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
                            formatFloat: 0
                        },
                        {
                            dataField: "AMT_TT",
                            caption: this.$t('amt_tt'),
                            allowEditing: false,
                            alignment: "right",
                            dataType: 'number',
                            formatFloat: 0
                        }
                    ]
                }
            ]
        }
    },

    methods: {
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

        onAfterLoad()
        {
        this.showLoading = false;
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
