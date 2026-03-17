<template>

    <v-container fluid v-resize="onResize">
        <v-row align="center" justify="center">
            <v-col cols="2" class="pl-2">
                <BaseDatePicker v-model="selectedDate" month default :label="$t('period')" />
            </v-col>
            <v-col cols="2">
                <BaseInput outlined :label="$t('item')" v-model="txtItem"/>
            </v-col>
            <v-col cols="7">
                <div class="d-flex align-center justify-end">
                    <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="OnSearch"  />
                    <BaseButton icon_type="process" :btn_text="$t('download')" @onclick="OnDowndLoad" :disabled="isProcessing" />
                </div>
            </v-col>
            <v-col cols="12">
                <DataGridView 
                    select_mode="Single" 
                    ref="dataGrid" 
                    :max_height="limitHeight" 
                    sel_procedure="LG_SEL_7050010_1_NJ" 
                    :filter_paras="[this.selectedDate, this.txtItem]"
                    :header="headers"
                    @onRowPrepared="onRowPrepared"
                />
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
import moment from "moment";
export default {
    layout: 'default',
    middleware: 'user',

    data() {
        return {
            selectedDate: '',
            txtItem : ''
        }
    },

    created() {},

    computed: {
        user() {
        return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return this.windowHeight - 200;
        },
        headers() {
            return [
                {
                    dataField: 'ITEM_CODE',
                    caption: this.$t('item_code'),
                    allowEditing: false,
                    width: 100
                },{
                    dataField: 'ITEM_NAME',
                    caption: this.$t('item_name'),
                    allowEditing: false,
                    width: 250
                },
                {
                    dataField: 'SPEC',
                    caption: this.$t('spec'),
                    allowEditing: false,
                    width: 150
                },
                {
                    dataField: 'AMT',
                    caption: this.$t('cost'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 0, 
                },
                {
                    dataField: 'U_PRICE_AVG',
                    caption: this.$t('unit_price'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 0, 
                    width: 100
                },
                {
                  caption: this.$t("real_sales_up"),
                  columns: [{
                          dataField: 'MAX_U_PRICE', 
                          caption: this.$t('max'), 
                          allowEditing: false, 
                          dataType: 'number',
                          formatFloat: 0,
                      },
                      {
                          dataField: "MIN_U_PRICE",
                          caption: this.$t("min"),
                          allowEditing: false,
                          dataType: 'number',
                          formatFloat: 0,
                      }
                  ]
                },
            ]
        }
    },

    methods: {
        onRowPrepared(e) {
            if (e.rowType === "data") {
                e.rowElement.style.fontWeight = "bold";
            }
         },
        async OnSearch() {
             this.$refs.dataGrid.loadData();
         },
        async OnDowndLoad() {    
            let pa = [  this.selectedDate];  
            let report_no = '';//this.sel_Report;    
            let l_month = moment(this.selectedDate, 'YYYYMM').format(this.curLang.MONTH_FORMAT);  
            let excel = [];
            let report_path = "";
            let report_name = "";
            report_path = "report/70/50/rpt7050010_01.xlsx"; 
            report_name = "rpt_7050010"+"_"+this.user.USER_ID+".xlsx"; 
            console.log(this.selectedDate)
            excel = [
                    {
                    sheet: 1,
                    insertRange: [
                        { range: "B3:B4", data: { MONTH: l_month }},//header
                    ],
                    insertRows: [
                        {   
                            startRow: 5, proc: "LG_SEL_7050010_1_NJ", params: [...pa],  subStyle: { font : {   bold: true   } } ,
                        },
                    ],
                    },
                ];
            if(!report_path) {
                this.showNotification(
                    "danger",
                    this.$t("please_select_report"),
                    "",
                    4000
                );
                return;
            }

            this.isProcessing = true;

            const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
            if(res && res.size > 0){
                this._ExcelSaveAs(res, report_name); 
            } else {
                this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
            }
            this.isProcessing = false;
            },
    }

}
</script>