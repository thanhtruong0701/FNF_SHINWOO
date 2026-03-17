<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
    <v-container fluid class="pa-0" v-resize="onResize">  
        <v-row no-gutters class=" pl-2 pt-2"> 
            <v-col cols="12">
                <v-card > 
                    <v-row  no-gutters> 
                        <v-col cols="12" class="pl-3" >
                            <div class="d-flex justify-end">  
                                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="DXG_GridData('S')" :disabled="isProcessing" />
                                <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onReport()" :disabled="isProcessing" />
                            </div>
                        </v-col>
                    </v-row>
                    <v-row  no-gutters class="pt-3">
                        <v-col cols="3" class="pl-3">
                            <BaseSelect outlined :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-value="PK" item-text="TEXT" />
                        </v-col> 
                        <v-col cols="2" class="pl-3">
                            <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-value="PK" item-text="TEXT" />                       
                        </v-col>
                        <v-col cols="2" class="pl-3">
                            <BaseSelect outlined :label="$t('kind')" v-model="sel_Kind" :lstData="cbo_Kind" item-value="CODE" item-text="NAME" />
                        </v-col> 
                        <v-col  cols="2" class="pl-3">
                            <BaseSelect outlined :label="$t('department')" v-model="sel_DEPARTMENT" :lstData="cbo_DEPARTMENT" item-value="PK" item-text="TEXT" />
                        </v-col>
                         <v-col cols="2" class="pl-3">
                             <BaseSelect outlined :label="$t('language')" v-model="sel_Lang" :lstData="cbo_Lang" item-value="CODE" item-text="NAME" />
                        </v-col>
                        <v-col cols="1" class="pl-3">
                            <BaseInput outlined  :label="$t('unit')" v-model="txt_Scale" @keyPressEnter="DXG_GridData('SCALE')" />
                        </v-col> 
                    </v-row>
                     <v-row no-gutters class="pb-1"> 
                        <v-col cols="3" class="pl-3"> 
                            <v-row>
                                <v-col cols="4"> 
                                   <BaseDatePicker outlined :label="$t('month')" v-model="dt_month" month default />
                                </v-col> 
                                <v-col cols="4" class="pl-1"> 
                                    <BaseDatePicker outlined v-model="dt_from" :label="$t('fr_date')" default></BaseDatePicker>
                                </v-col> 
                                <v-col cols="4" class="pl-1"> 
                                    <BaseDatePicker outlined v-model="dt_to" :label="$t('to_date')" default></BaseDatePicker>
                                </v-col> 
                            </v-row>
                        </v-col> 
                        <v-col cols="2" class="pl-3 pt-3">
                            <BaseSelect outlined :label="$t('status')" v-model="sel_Status" :lstData="cbo_Status" item-value="CODE" item-text="NAME" />
                        </v-col> 
                        <v-col cols="2" class="pl-3 pt-3">
                            <BaseSelect outlined :label="$t('asset_type')" v-model="sel_Assettype" :lstData="cbo_Assettype" item-value="CODE" item-text="NAME" />
                        </v-col> 
                        <v-col cols="2" class="pl-3 pt-3">
                            <BaseInput outlined :label="$t('asset_no')" v-model="txt_Asset_NO"/>
                        </v-col> 
                        <v-col cols="2" class="pl-3 pt-3">
                            <BaseSelect outlined :label="$t('report')" v-model="sel_Report" :lstData="cbo_Report" item-value="CODE" item-text="NAME" />
                        </v-col> 
                        <v-col cols="1" class="pl-3 pt-3 pr-5"> 
                            {{txt_Bookccy}}
                        </v-col> 
                    </v-row>
                </v-card>  
            </v-col>
        </v-row> 
        <v-row  no-gutters >
            <v-col cols="12" class="pt-2">
                 <DataGridView
                    ref="grdData"
                    :max_height="this.windowHeight - 270"  :filterRow="true"
                    :header="[
                        {
                            dataField: 'NO',
                            caption: this.$t('no'),
                            allowEditing: false
                        }, 
                        {
                            dataField: 'STATUS',
                            caption: this.$t('status'),
                            allowEditing: false
                        }, 
                        {
                            dataField: 'FA_CD',
                            caption: this.$t('fa_cd'),
                            allowEditing: false
                        },
                        {
                            dataField: 'FA_NM',
                            caption: this.$t('fa_nm'),
                            allowEditing: false
                        },
                        {
                            dataField: 'PL_CD',
                            caption: this.$t('pl_cd'),
                            allowEditing: false
                        },
                        {
                            dataField: 'PL_NM',
                            caption: this.$t('pl_nm'),
                            allowEditing: false,
                        },
                        {
                            dataField: 'FA_KIND_CD',
                            caption: this.$t('fa_kind_cd')
                        },
                        {
                            dataField: 'FA_USE_DATE',
                            caption: this.$t('fa_use_date'),
                            allowEditing: false,
                            dataType: 'date',
                            format: this.curLang.DATE_FORMAT
                        },
                        {
                            dataField: 'FA_COST',
                            caption: this.$t('fa_cost'),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: 2,
                            summaryType: 'sum',
                        },
                        {
                            dataField: 'FA_DEPR_AMT',
                            caption: this.$t('fa_depr_amt'),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: 2,
                            summaryType: 'sum',
                        },
                        {
                            dataField: 'ACCUM_AMT',
                            caption: this.$t('accum_amt'),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: 2,
                            summaryType: 'sum',
                        },
                        {
                            dataField: 'REMAIN_AMT',
                            caption: this.$t('remain_amt'),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: 2,
                            summaryType: 'sum',
                        },
                        {
                            dataField: 'UNUSED_DT',
                            caption: this.$t('unused_date'),
                            allowEditing: false,
                            dataType: 'date',
                            format: this.curLang.DATE_FORMAT
                        },
                        {
                            dataField: 'CEASED_DT',
                            caption: this.$t('ceased_date'),
                            allowEditing: false,
                            dataType: 'date',
                            format: this.curLang.DATE_FORMAT
                        },
                    ]" 
                    sel_procedure="AC_SEL_6070050_03"
                    :filter_paras="[
                        this.sel_Company, 
                        this.sel_Kind, 
                        this.txt_Depar_pk, 
                        this.sel_Status, 
                        this.txt_Asset_NO, 
                        this.txt_Asset_NM, 
                        this.dt_from, 
                        this.dt_to, 
                        this.txt_Scale, 
                        this.sel_Assettype, 
                        this.lstBizPlace,
                        this.txtType
                    ]"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    @is_process="isProcessing = $event"
                />
            </v-col>
        </v-row>   
        <v-dialog v-model="dlg_GetDPM" width="500"   >  
                <v-card  class="pl-10 pr-10" >
                    <v-row> 
                            <v-col cols="8" class="pl-7">
                                <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="cbo_Company_p"  v-model="sel_Company_p" ></v-select>
                            </v-col> 
                            <v-col cols="2"> 
                                <v-btn icon tile color="success"        :disabled="false" @click="DXG_GridData_POP" > 
                                    <v-icon>mdi-magnify</v-icon>
                                </v-btn> 
                            </v-col>
                            <v-col cols="2"> 
                                <v-btn icon tile color="success"        :disabled="false" @click="On_GETDPM" > 
                                    <v-icon>mdi-hand-pointing-right</v-icon>{{$t('selected')}}
                                </v-btn> 
                            </v-col>
                    </v-row>
                </v-card>
                <v-card class="pl-10 pr-10">
                    <v-row> 
                            <v-col cols="12">
                                <v-treeview activatable dense hoverable return-object transition class="pointer" item-key="PK" item-text="PLC_INFO" 
                                :active.sync="active" :color="currentTheme" :items="listTreeDep" @update:active="onSelectAccNode">
                                </v-treeview> 
                            </v-col>
                        </v-row> 
                </v-card>
        </v-dialog>    
        <alert-dialog ref="alertDialog" ></alert-dialog>     
    </v-container>   
</template>
<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>  
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
    import ConfirmDialog        from "@/components/dialog/ConfirmDialog";  
    import AlertDialog          from "@/components/dialog/AlertDialog";  
    import DatePicker           from '@/components/control/DatePicker';
    import DateControl          from '@/components/control/DateControl';
    import NumberControl        from '@/components/control/NumberControl.vue';
    import DynamicDialog        from "@/components/dialog/DynamicDialog";
    import AccountDialog        from "@/components/dialog/AccountDialog";
    import listToTree           from "list-to-tree-lite"
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/  
    export default 
    {
        /*############### DEFAULT #######################*/
            layout: "default",
            middleware: "user",
        /*############### components ####################*/
            components: 
            {  
                ConfirmDialog, 
                AlertDialog, 
                DatePicker,
                DateControl,
                NumberControl,
                DynamicDialog,
                AccountDialog 
            },
        /*############### data ##########################*/
            data: () => 
            ({ 
                cbo_Company    : [],
                sel_Company    : "", 
                cbo_Company_p  : [],
                sel_Company_p  : "", 
                cbo_Report     : [],
                sel_Report     : "",
                cbo_Kind       : [],
                sel_Kind       : "", 
                cbo_Lang       : [],
                sel_Lang       : "", 
                cbo_Status     : [],
                sel_Status     : "", 
                cbo_Assettype  : [],
                sel_Assettype  : "", 
                txt_Bookccy    : "",
                txt_Asset_NO   : "",
                txt_Asset_NM   : "", 
                txt_Scale      : 1,
                dt_month       : "",
                dt_from        : "",
                dt_to          : "",
                txt_Depar_cd   : "",
                txt_Depar_nm   : "",
                txt_Depar_pk   : "",
                dxg_data       : [], 
                ARR_ITEM       : [],
                dlg_GetDPM     : false,
                active         : [], 
                listTreeDep    : [],
                cbo_DEPARTMENT : [], 
                sel_DEPARTMENT : "",
                bizPlaceList   : [],
                lstBizPlace    : "",
                txtType        : "S",
            }),
        /*############### created #######################*/
            created() 
            {  
                 this.getCompanyList();  
            },
        /*############### watch ######################*/
             watch:
            {
                 sel_Company(val)
                 {
                     if(val)
                     {
                        this.getCommonCode("KIND");
                        this.getCommonCode("LANG");
                        this.getCommonCode("STATUS");
                        this.getCommonCode("ASSET");
                        this.getCommonCode("DEPARTMENT");
                        this.getCommonCode("CCY");
                        this.getCommonCode("REPORT");
                        this.getBiz_place();
                     }
                },
                dt_month(val) {
                    if (val) {
                        this.On_change_date();
                    }
                },
            },
        /*############### computed ######################*/
            computed:
            {  
                 user() { return this.$store.getters["auth/user"] },
                 limitHeight() { return this.windowHeight-260 },  
            },
        /*############### mounted #######################*/
            mounted() 
            {    
                this.sel_Company = this.user.TCO_COMPANY_PK;
                this.sel_Company_p = this.user.TCO_COMPANY_PK;
            }, 
        /*############### methods #######################*/
            methods: 
            {   
                    async getCompanyList()
                    { 
                        const dso = { type: "list", selpro: "sys_sel_list_company", para: [this.user.PK] };
                        const result = await this._dsoCall(dso, "select", false); 
                        if (result) 
                        {
                            this.cbo_Company = result;
                            this.cbo_Company_p = result;
                            this.sel_Company = this.cbo_Company[0].PK;
                        } 
                        else 
                        {
                            this.cbo_Company = [];
                            this.cbo_Company_p = [];
                            this.sel_Company = "";
                        }
                    },
                    async getCommonCode(obj)
                    { 
                        var Param = [];
                        switch(obj)
                        {
                            case "KIND":
                                this.Param = "ACDF0010";
                            break;
                            case "LANG":
                                this.Param = "COAB0070";
                            break;
                            case "STATUS":
                                this.Param = "ACDF0070";
                            break;
                            case "ASSET":
                                this.Param = "GFQC0025";
                            break;
                            case "CCY":
                                this.Param = "ACBG0040";
                            break;
                            case "DEPR_METHOD":
                                this.Param = "ACDF0060";
                            break;
                            case "DEPARTMENT":
                                this.Param = this.sel_Company; 
                            break;
                            case "REPORT":
                                this.Param = "ACJS0260"; 
                            break;
                        }
                       // const result =  await this._getCommonCode(this.Param, this.sel_Company);  
                        const result =  (obj == "DEPARTMENT")?await this._getOrg(this.Param):await this._getCommonCode(this.Param, this.sel_Company); 
                        if (result.length>0) 
                        {
                            switch(obj)
                            {
                                case "KIND":
                                    var _KIND = result;
                                    _KIND.push({CODE:"ALL", NAME: "SELECT ALL"});
                                    this.cbo_Kind = _KIND;
                                    this.sel_Kind = "ALL";
                                break;
                                case "LANG":
                                    this.cbo_Lang = result;
                                    this.sel_Lang = result[0].CODE;
                                break;
                                case "STATUS":
                                    this.cbo_Status = result;
                                    this.sel_Status = result[0].CODE;
                                break;
                                case "ASSET":
                                    var copy_result = result;
                                    copy_result.push({CODE:"ALL", NAME: "SELECT ALL"});
                                    this.cbo_Assettype = copy_result;
                                    //console.log(copy_result)
                                    this.sel_Assettype = "ALL";
                                break;
                                case "CCY":
                                    for(var i = 0 ; i < result.length; i++)
                                    {
                                        if(result[i].DEF_YN == 'Y')
                                        {
                                            this.txt_Bookccy = result[i].CODE;
                                        }
                                    }
                                break;
                                 case "DEPARTMENT":
                                    this.cbo_DEPARTMENT = result;
                                    this.sel_DEPARTMENT = result[0].PK ;
                                break;
                                case "REPORT":
                                    this.cbo_Report = result;
                                    this.sel_Report = result[0].CODE;
                                break;
                            }
                        }  
                    } ,
                    async DXG_GridData(obj)
                    {
                        var sp = ""; 
                         switch(obj)
                        {
                            case'S': 
                                this.txtType = 'S';
                                this.$refs.grdData.loadData();

                              //  this.sp = "AC_SEL_6070050_01";  
                            break; 
                            case'SCALE':
                                this.txtType = 'SCALE';
                                this.$refs.grdData.loadData();
                              //  this.sp = "AC_SEL_6070050_02";   
                            break;
                        }
                       // const dso = { type: 'grid',  selpro: this.sp, para: [this.sel_Company, this.sel_Kind, this.txt_Depar_pk, this.sel_Status, this.txt_Asset_NO, this.txt_Asset_NM, this.dt_from, this.dt_to, this.txt_Scale, this.sel_Assettype, this.lstBizPlace] }
                        //console.log(dso);
                      //  this.dxg_data = await this._dsoCall(dso, 'select', false) ;
                    }, 
                    On_Open_Depart()
                    {
                        this.dlg_GetDPM = true;
                    },
                    onSelectAccNode() 
                    { 
                        if (!this.active.length) 
                        {
                            this.selectedNode = [];
                            this.txt_Depar_pk = "";
                        } else 
                        {
                            this.selectedNode = { ...this.active[0] }; 
                        }
                    },
                    On_GETDPM()
                    {
                        this.txt_Depar_pk = this.selectedNode.PK;
                        this.txt_Depar_nm = this.selectedNode.PLC_INFO;
                        this.dlg_GetDPM = false;
                    },
                    async DXG_GridData_POP() 
                    {
                        const dso =  {  type: 'list', selpro: 'AC_SEL_6070050_POP_01', para: [ this.sel_Company_p ] }
                        const result = await this._dsoCall(dso, 'select', false)
                        if(result) {
                            this.listTreeDep = listToTree(result, { idKey: 'PK', parentKey: 'P_PK'/*, childrenKey: 'childMenu'*/ })
                        } else {
                            this.listTreeDep = []
                        }
                    },
                    async getBiz_place()
                    {
                        this.bizPlaceList = [];
                        const dso_bizplace_list = {
                            type: 'list',
                            selpro: 'SYS_SEL_BIZ_PLACE_V2',
                            para: [this.sel_Company, this.user.PK]
                        }
                        this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
                        if(this.bizPlaceList.length > 0)
                        {
                            this.lstBizPlace = this.bizPlaceList[0].PK;
                        }
                    },  
                    On_change_date() {
                        //month 
                        this.dt_from = this._startMonth(this.dt_month); // moment(this.dt_month, 'YYYYMM').startOf('month').format('YYYYMMDD');
                        this.dt_to = this._endMonth(this.dt_month); //moment(this.dt_month, 'YYYYMM').endOf('month').format('YYYYMMDD');
                    },
                    /* REPORT EXCEL*/
                    async onReport() 
                    {
                        let pa = [this.sel_Company, 
                                this.sel_Kind, 
                                this.txt_Depar_pk, 
                                this.sel_Status, 
                                this.txt_Asset_NO, 
                                this.txt_Asset_NM, 
                                this.dt_from, 
                                this.dt_to, 
                                this.txt_Scale, 
                                this.sel_Assettype, 
                                this.lstBizPlace, 
                                this.txtType];
                        let pa1 = [this.sel_Company, 
                                this.sel_Kind, 
                                this.txt_Depar_pk, 
                                this.sel_Status, 
                                this.txt_Asset_NO, 
                                this.txt_Asset_NM, 
                                this.dt_from, 
                                this.dt_to, 
                                this.lstBizPlace];        
                        let report_no = this.sel_Report;    
                        var report_info = this.cbo_Report.find(x => x.CODE == this.sel_Report); 
                        var BizPlace_info   = this.bizPlaceList.find(x => x.PK == this.lstBizPlace); 
                        console.log(report_info);  
                        let excel = [];
                        let report_path = "";
                        let report_name = "";
                        let l_company = BizPlace_info.TEXT;
                        let l_address = BizPlace_info.ADDR_NM1;
                        let l_taxcode = BizPlace_info.TAX_CD;
                        let l_ccy = this.txt_Bookccy;
                        if(report_info.VAL2== "" || report_info.VAL2== "null" || report_info.VAL2 == null || report_info.VAL2 == undefined)
                        { 
                            var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACJS0260";
                            this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR );
                            return;
                        }
                        switch(report_no) { 
                            case "01": 
                            // report_path = "report/60/70/rpt_6070050_BBKK.xlsx";
                                report_path = "/report/"+  report_info.VAL2 + "/" + report_info.VAL3 +".xlsx"; //60/70/
                                report_name =  report_info.VAL3 +"_"+ this.user.USER_ID +".xlsx";//"rpt_6070050_BBKK.xlsx";
                                excel = [
                                    {
                                        sheet: 1,
                                        insertRange: [
                                            { range: "A1:V10", data: {COMPANY : l_company, ADDRESS: l_address, TAXCODE: l_taxcode, CCY : l_ccy}},//header
                                        ],
                                        insertRows: [
                                            {   
                                                startRow: 14,
                                                proc: "AC_RPT_6070050_03",
                                                params: [...pa],
                                                sumColumns: ["FA_QTY" ,"FA_COST" ,"REMAIN_AMT"],
                                                total: [
                                                    { 
                                                        column: null, 
                                                        isDisplay: true, 
                                                        type: "SUM", 
                                                        text: "Total: ", 
                                                        isMerge: true, 
                                                        isGrandTotal: true, 
                                                        font: { size: 13, bold: true }, 
                                                        merge:{ from: 1, to: 5 }, 
                                                        fill: { type: 'pattern', pattern:'solid', fgColor:{ argb:'b5fcb5' }, bgColor:{ argb:'b5fcb5' }}
                                                    }
                                                ],
                                            },
                                        ],
                                    },
                                ];
                            break;
                            case "02": 
                            // report_path = "report/60/70/rpt_6070050_Fixed_Asset_List.xlsx";
                                report_path = "/report/"+  report_info.VAL2 + "/" + report_info.VAL3 + ".xlsx";
                                report_name = report_info.VAL3 +"_"+ this.user.USER_ID +".xlsx"; //"rpt_6070050_Fixed_Asset_List.xlsx";
                                excel = [
                                    {
                                        sheet: 1,
                                        insertRange: [
                                            { range: "A1:BY8", proc: "AC_RPT_6070050_HEADER", params: [this.sel_Company, this.lstBizPlace, this.dt_from, this.dt_to, this.sel_Lang]  },//header
                                        ],
                                        insertRows: [
                                            {   
                                                startRow: 9, proc: "AC_RPT_6070050_FA", params: [...pa1],  
                                                sumColumns: ["FA_FCOST", "FA_COST", "I_FAMT", "I_AMT", "D_FAMT", "D_AMT", "END_COST_FAMT", "END_COST_AMT", "FA_DEPR_FAMT", "FA_DEPR_AMT", "FD_ACCUM_DEPR_FAMT", "FD_ACCUM_DEPR_AMT", "FD_REMAIN_FAMT", "FD_REMAIN_AMT"],
                                                total: [
                                                    { 
                                                        column: null, 
                                                        isDisplay: true, 
                                                        type: "SUM", 
                                                        text: this.sel_Lang == "VIE" ? "Tổng": "Total ", 
                                                        isMerge: true, 
                                                        isGrandTotal: true, 
                                                        font: { size: 11, bold: true }, 
                                                        merge:{ from: 1, to: 6 }, 
                                                        fill: { type: 'pattern', pattern:'solid', fgColor:{ argb:'D9D9D9' }, bgColor:{ argb:'D9D9D9' }}
                                                    }
                                                ],
                                            },
                                        ],
                                    },
                                ];
                            break;
                        }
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
    };
/*==================================================================== END export default  ========================================================================================*/ 
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
 
