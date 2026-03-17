<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row dense class="pa-1">
        <v-col cols="12">
            <v-card>
                <v-row dense class="pa-2">
                    <v-col cols="3">
                        <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker default :label="$t('year')" v-model="dt_Year" year />
                    </v-col>
                    <v-col cols="3">
                        <BaseSelect :label="$t('report_type')" v-model="sel_Report" :lstData="cbo_Report" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-spacer />
                    <div class="d-flex">
                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="false" @onclick="onClick('SEARCH')" />
                        <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="btnPrint" @onclick="onClick('PRINT')" />
                    </div>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row dense>
        <v-col cols="12" class="pa-1">
            <DataGridView ref="gridBudget" :max_height="gridHeight" select_mode="Single" :header="gridHeader" @onCellPrepared="onCellPrepared" @onRowPrepared="onRowPrepared" @setDataSource="afterLoad" sel_procedure="AC_SEL_6021050_01" :filter_paras="[sel_Company, dt_Year]" />
        </v-col>
    </v-row>

    <alert-dialog ref="alertDialog"></alert-dialog>
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import AlertDialog from "@/components/dialog/AlertDialog";
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        AlertDialog,
    },
    /*############### data ##########################*/
    data: () =>
        ({
            btnSearch: false,
            btnPrint: false,

            _Action: '',

            cbo_Company: [],
            sel_Company: '',
            cbo_Report: [],
            sel_Report: '',
            dt_Year: '',
            gridHeader: [],

        }),
    /*############### created #######################*/
    created() {
        this.getCompanyList();
        this.create_header();
    },
    /*############### watch ######################*/
    watch: {
        sel_Company(val) {
            if (val) {
                this.getCommonCode("REPORT");
            }
        },
        dt_Year(val) {
            this.create_header();
        }
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        gridHeight() {
            return this.windowHeight - 200
        },
    },
    /*############### mounted #######################*/
    mounted() {
        this.sel_Company = this.user.TCO_COMPANY_PK;
    },
    /*############### methods #######################*/
    methods: {
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "sys_sel_list_company",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.cbo_Company = result;
                this.sel_Company = this.cbo_Company[0].PK;
            } else {
                this.cbo_Company = [];
                this.sel_Company = "";
            }
        },
        async getCommonCode(obj) {
            var Param = [];
            switch (obj) {
                case "REPORT":
                    this.Param = 'ACRPT01';
                    break;
            }
            const result = await this._getCommonCode(this.Param, this.sel_Company);
            if (result.length > 0) {
                switch (obj) {
                    case "REPORT":
                        var copy_report = [...result];
                        copy_report = copy_report.filter(x => x.VAL1 == "rpt6021050")
                        this.cbo_Report = copy_report.sort(function (a, b) {
                            return a.ORD - b.ORD;
                        });
                        if (this.cbo_Report.length > 0) {
                            this.sel_Report = this.cbo_Report[0].CODE;
                        }
                        break;
                }
            }
        },
        onClick(obj) {
            this._Action = obj;
            switch (obj) {
                case "SEARCH":
                    this.$refs.gridBudget.loadData();
                    break;
                case "PRINT":
                    this.onReport();
                    break;
            }
        },
        create_header() {
            var obj_col = [];
            var next_col = 0;
            for (var i = 1; i <= 12; i++) {
                var l_year = (this.dt_Year == "") ? this._formatDate(this._CurrentDate(""), 'month', 'YYYY') : this.dt_Year;

                var yyyymm = l_year + '' + (i < 10 ? '0' + i : i);
                //console.log(yyyymm)
                var start_month = this._startMonth(yyyymm);
                var end_month = this._endMonth(yyyymm);
                //console.log(end_month)
                var end_date = Number(this._endMonth(yyyymm, 'DD'));
                //console.log(end_date)
                for (let j = 1; j <= end_date; j++) {
                    next_col = next_col + 1;
                    //console.log(j)
                    var day = i + ' 월 ' + j + ' 일';
                    var obj = {
                        dataField: 'COL_' + next_col,
                        caption: day,
                        allowEditing: false,
                        dataType: "number"
                    };
                    //console.log(obj)
                    obj_col.push(obj);
                }
                // console.log(obj_col)
            }
            // ROW_ID, ROW_NM, COL_NM1, COL_NM2, COL_NM3, COL_NM4, COL_NM5, ROW_ID_1, TOTAL, COL_1
            var header = [{
                    dataField: 'ROW_NM',
                    caption: this.$t('no'),
                    allowEditing: false
                },
                {
                    dataField: 'COL_NM1',
                    caption: this.$t('class_a'),
                    allowEditing: false,
                    allowMerge: true
                },
                {
                    dataField: 'COL_NM2',
                    caption: this.$t('class_b'),
                    allowEditing: false
                },
                {
                    dataField: 'COL_NM3',
                    caption: this.$t('currency'),
                    allowEditing: false
                },
                {
                    dataField: 'COL_NM4',
                    caption: this.$t('performance'),
                    allowEditing: false
                },
                {
                    dataField: 'COL_NM5',
                    caption: this.$t('budget'),
                    allowEditing: false
                },
                {
                    dataField: 'COL_0',
                    caption: this.$t('summary(1/1~12/31)'),
                    allowEditing: false,
                    dataType: "number",
                    width: 130
                }
            ];
            this.gridHeader = header.concat(obj_col);
        },
        onRowPrepared(e) {
            if (e.rowType == "data") {

                if (e.data.ROW_NM == '(1)') {
                    e.rowElement.style.backgroundColor = "#FFFFFF";
                }
                if (e.data.ROW_NM == '(2)') {
                    e.rowElement.style.backgroundColor = "#A2D2FF";
                }
                if (e.data.ROW_NM == '(13)' || e.data.ROW_NM == '(17)' || e.data.ROW_NM == '(3)') {
                    e.rowElement.style.backgroundColor = "#A2D2FF";
                }
                if (e.data.ROW_NM == '(21)') {
                    e.rowElement.style.backgroundColor = "#FF865E";
                }
                if (e.data.ROW_NM == '(22)' || e.data.ROW_NM == '(38)' || e.data.ROW_NM == '(44)') {
                    e.rowElement.style.backgroundColor = "#FF865E";
                }
                if (e.data.ROW_NM == '(53)') {
                    e.rowElement.style.backgroundColor = "#B2F9FC";
                }
            }
        },
        onCellPrepared(e) {
            if (e.rowType == "data") {
                if (e.column.dataField == "ROW_ID" || e.column.dataField == "ROW_NM") {
                    if (e.value == ' 입금 ' || e.value == '(2)' || e.value == '(3)' || e.value == '(4)' || e.value == ' ' ||
                        e.value == '(6)' || e.value == '(7)' || e.value == '(8)' || e.value == '(9)' ||
                        e.value == '(10)' || e.value == '(11)' || e.value == '(12)' || e.value == '(13)' ||
                        e.value == '(14)' || e.value == '(15)' || e.value == '(16)' || e.value == '(17)' || e.value == '(18)' || e.value == '(19)' || e.value == '(20)') {
                        e.cellElement.style.backgroundColor = "#A2D2FF";
                        e.cellElement.style.textAlign = 'center'
                    }
                    if (e.value == ' 출금' || e.value == '(21)' || e.value == '(22)' || e.value == '(23)' || e.value == '(24)' || e.value == '(25)' ||
                        e.value == '(26)' || e.value == '(27)' || e.value == '(28)' || e.value == '(29)' || e.value == '(30)' || e.value == '(31)' || e.value == '(32)' ||
                        e.value == '(33)' || e.value == '(34)' || e.value == '(35)' || e.value == '(36)' || e.value == '(37)' || e.value == '(38)' || e.value == '(39)' ||
                        e.value == '(40)' || e.value == '(41)' || e.value == '(42)' || e.value == '(43)' || e.value == '(44)' || e.value == '(45)' || e.value == '(46)' ||
                        e.value == '(47)' || e.value == '(48)' || e.value == '(49)' || e.value == '(50)' || e.value == '(51)' || e.value == '(52)') {
                        e.cellElement.style.backgroundColor = "#FF865E";
                        e.cellElement.style.textAlign = 'center'
                    }

                }
                // else if ( e.column.dataField == "GAP_AMT") 
                // { e.rowElement.style.color = ""; e.rowElement.style.fontWeight = "bold";
                // e.cellElement.style.backgroundColor = '#FFFFFF';
                // e.cellElement.style.color = "#FF0000"
                // e.cellElement.style.fontWeight = 'bold';
                // }
                // else {
                // e.cellElement.style.backgroundColor = "#E1F5FE";
                // }
            }
        },
        afterLoad() {
            
            var _datetable = this.$refs.gridBudget.getDataSource();
            // for (var i = 0; i < _datetable.length; i++) { 

                // var _item = _datetable[i];
                // console.log(_item);
                for (let j = 0; j <= 367; j++) {
                    
                    var _col_nm = 'COL_'+j; 
                    var _pk = 0;
                    var _col_data = 0;
                    
                    var total_2=0;
                    for(let k = 3; k<= 11;k++)
                    {
                            _col_data = _datetable[k][_col_nm];
                            total_2 = Number(total_2) +  Number(_col_data);
                    }
                    // console.log(total_2)
                    if(total_2>0)
                    {
                        _pk = _datetable[2].PK;
                        // console.log(_pk)
                        this.$refs.gridBudget.setCellValue('COL_' + j, total_2, _pk)
                    } 

                    var total_12=0;
                    for(let k = 13; k<= 15;k++)
                    {
                            _col_data = _datetable[k][_col_nm];
                            total_12 = Number(total_12)+  Number(_col_data)
                    }
                    if(total_12>0)
                    {
                        _pk = _datetable[22].PK;
                        this.$refs.gridBudget.setCellValue('COL_' + j, total_12, _pk)
                    } 

                    var total_16=0;
                    for(let k = 17; k<= 19;k++)
                    {
                             _col_data = _datetable[k][_col_nm];
                            total_16 = Number(total_16)+  Number(_col_data)
                    }
                    if(total_16>0)
                    {
                        _pk = _datetable[16].PK;
                        this.$refs.gridBudget.setCellValue('COL_' + j, total_16, _pk)
                    } 

                    var total_1 = Number(total_2)+Number(total_12)+Number(total_16);
                    if(total_1>0)
                    {
                            _pk = _datetable[1].PK;
                            this.$refs.gridBudget.setCellValue('COL_' + j, total_1, _pk) 
                    } 




                    var total_21=0;
                    for(let k = 22; k<= 36;k++)
                    {
                             _col_data = _datetable[k][_col_nm];
                            total_21 = Number(total_21)+  Number(_col_data)
                    }
                    if(total_21>0)
                    {
                        _pk = _datetable[21].PK;
                        this.$refs.gridBudget.setCellValue('COL_' + j, total_21, _pk)
                    } 
                     var total_37=0;
                    for(let k = 38; k<= 42;k++)
                    {
                             _col_data = _datetable[k][_col_nm];
                            total_37 = Number(total_37)+  Number(_col_data)
                    }
                    if(total_37>0)
                    {
                        _pk = _datetable[37].PK;
                        this.$refs.gridBudget.setCellValue('COL_' + j, total_37, _pk)
                    } 
                     var total_43=0;
                    for(let k = 44; k<= 46;k++)
                    {
                             _col_data = _datetable[k][_col_nm];
                            total_43 = Number(total_43)+  Number(_col_data)
                    }
                    if(total_43>0)
                    {
                        _pk = _datetable[43].PK;
                        this.$refs.gridBudget.setCellValue('COL_' + j, total_43, _pk)
                    } 

                    var total_20 = Number(total_21)+Number(total_37)+Number(total_43);
                    if(total_20>0)
                    {
                            _pk = _datetable[20].PK;
                            this.$refs.gridBudget.setCellValue('COL_' + j, total_20, _pk) 
                    } 

                    var total_47 = 0;
                    if(j==0)
                    {
                        for(let k = 48; k<= 51;k++)
                        {   

                                _col_data = _datetable[k][_col_nm];
                                total_47 = Number(total_47)+  Number(_col_data)
                        }
                        total_47 = Number(total_47) + Number(_datetable[47][_col_nm]);
                    }
                    else
                    {
                        total_47 = _datetable[47][_col_nm];
                    }
                    
                    var total_0 = _datetable[0][_col_nm];
                    //  console.log(" var total_0"+_col_nm,total_0); 
                     _pk = _datetable[0].PK;
                     if(j == 0)
                     {
                         _datetable[0]['COL_0'] = "777067571";
                        //  this.$refs.gridBudget.setCellValue('COL_' + j, , _pk);
                         total_0 = "777067571";
                     }

                     

                    _pk = _datetable[52].PK; 

                    var total_52 = Number(total_0) + Number(total_1)+ Number(total_20)+ Number(total_47);
                    // if(j>0)
                    // {   
                    //     console.log("total_0",total_0); 
                    //     console.log("total_1",total_1); 
                    //     console.log("total_20",total_20); 
                    //     console.log("total_47",total_47)
                    // }
                    this.$refs.gridBudget.setCellValue('COL_' + j, total_52, _pk);

                     _pk = _datetable[0].PK;
                       
                     if(j == 0)
                     {
                        //  console.log('COL_' + j+1)
                         this.$refs.gridBudget.setCellValue('COL_' + (j+1), "777067571"/*_datetable[0]['COL_0']*/, _pk);
                     }
                     if(j >= 1)
                     {
                        //   console.log("j >= 1",'COL_' + (j+1))
                        this.$refs.gridBudget.setCellValue('COL_' + (j+1), total_52, _pk);
                     }

                } 
            // }

            // 
        },  
        async onReport() {
            var company_info = this.cbo_Company.find(x => x.PK == this.sel_Company);
            var report_info = this.cbo_Report.find(x => x.CODE == this.sel_Report);
            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01/rpt6021050";
                this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                return;
            }
            var NHUAN_YN = this.nam_nhuan(this.dt_Year) == true ? 'Y' : 'N';
            var param = [{
                P_RPT_ID: report_info.VAL1,
                P_RPT_URL: report_info.VAL2,
                P_RPT_FILE: report_info.VAL3,
                P_COMP_ID: company_info.PARTNER_ID,
                P_COMP_NM: company_info.TEXT,
                P_COMP_TAX: company_info.TAX_CODE,
                P_COMP_ADD: company_info.ADDR1,
                P_COMPANY: this.sel_Company,
                P_YEAR: this.dt_Year,
                P_NHUAN_YN: NHUAN_YN
            }];
            var file_nm = report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
            var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;

            try {
                const result = await this.$axios.$get(url_path, {
                    responseType: "blob",
                    params: {
                        para: param
                    }
                });
                if (result) {
                    this._ExcelSaveAs(result, file_nm);
                }
            } catch (e) {
                this.showNotification("danger", e.message, "", 4000);
            }
        }

    }
};
/*==================================================================== END export default  ========================================================================================*/
</script><!-- === vng-154 dvg ===-->
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
