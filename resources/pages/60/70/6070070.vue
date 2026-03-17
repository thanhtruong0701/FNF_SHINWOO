<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
    <v-container fluid class="pa-0" v-resize="onResize">  
        <v-row no-gutters class=" pl-2 pt-2"> 
            <v-col cols="12">
                <v-card > 
                    <v-row   no-gutters> 
                        <v-col cols="12" class="pl-7 pt-3 pb-3">
                            <div class="d-flex justify-end">
                                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnOnSearch')" :disabled="isProcessing" />  
                                <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="false" @onclick="onClickButton('btnAddNew')"/> 
                                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="false"  @onclick="onClickButton('btnSave')"/>                                                                           
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="false"  @onclick="onClickButton('btnDelete')"/> 
                                <BaseButton icon_type="save_all" :btn_text="$t('save_all')" :disabled="false"  @onclick="onClickButton('btnUpdAll')"/>                                              
                                <BaseButton icon_type="delete" :btn_text="$t('delete_all')" :disabled="false"  @onclick="onClickButton('btnDeleteAll')"/> 
                                <BaseButton icon_type="print" :btn_text="$t('print')" @onclick="onClickButton('btnPrint')" :disabled="isProcessing" />
                            </div>
                        </v-col>
                    </v-row>
                    <v-row  no-gutters>
                        <v-col cols="3" class="pl-5 pt-3 pb-3">
                            <BaseSelect outlined :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK"/>
                        </v-col>
                        <v-col cols="3" class="pl-5 pt-3 pb-3">
                            <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-value="PK" item-text="TEXT" />
                        </v-col>
                        <v-col cols="2" class="pl-5 pt-3 pb-3">
                            <BaseSelect outlined :label="$t('asset_type')" v-model="sel_Assettype" :lstData="cbo_Assettype" item-text="NAME" item-value="CODE" :text_all="$t('select_all')"/>
                        </v-col>
                        <v-col cols="3" class="pl-5 pt-3 pb-3">
                            <BaseInput outlined :label="$t('asset_name')" v-model="txt_Asset_NM"/>
                        </v-col>
                    </v-row> 
                    <v-row  no-gutters>
                        <v-col cols="3" class="pl-5 pt-3 pb-3">
                            <v-row align="center" justify="space-between" no-gutters>
                                <v-col md="6">
                                    <BaseDatePicker outlined start :label="$t('frm_crt_date')" v-model="txtFrmCrt_dt"/>
                                </v-col>
                                <v-col md="6" class="pl-2">
                                    <BaseDatePicker outlined default :label="$t('to_crt_date')" v-model="txtToCrt_dt"/>
                                </v-col>
                            </v-row>
                        </v-col>
                        <v-col cols="3" class="pl-5 pt-3 pb-3">
                            <BaseInput outlined :label="$t('create_by')" v-model="txtCrt_by"/>
                        </v-col>
                        <v-col cols="4" class="pl-5 pt-3 pb-3">
                            <GwImportExcelFile 
                                :label="$t('import_fixed_asset_opening')" 
                                :impTempFile="'report/60/70/imp_6070070_FIXED_ASSET_OPENING.xlsx'" 
                                :impProc="'AC_IMP_6070070_FA_OPENING_NC'" 
                                :impStartRow="4" 
                                :impEndCol="64"
                                :impAddParam="[sel_Company, lstBizPlace]">
                                @onAfterImport="onAfterImport"
                            </GwImportExcelFile>
                        </v-col>
                    </v-row> 
                </v-card>  
            </v-col>
        </v-row> 
        <v-row  no-gutters >
            <v-col cols="12" class="pt-2">
                <DataGridView
                    ref="gridData"
                    :header="headers"
                    select_mode="Single"
                    :auto_load="true"
                    :max_height="this.windowHeight - 250"
                    sel_procedure="AC_SEL_6070070_1"
                    :upd_procedure="btn == 'btn1' ? 'AC_UPD_6070070_1' : 'AC_UPD_6070070_2'"
                    :filter_paras="[
                       this.sel_Company, 
                       this.lstBizPlace,
                       this.txt_Asset_NM, 
                       this.sel_Assettype,
                       this.txtFrmCrt_dt,
                       this.txtToCrt_dt,
                       this.txtCrt_by
                    ]"  :filterRow="true"
                    :update_paras="
                    btn == 'btn1' ? 
                    [
                        'ROWNUM',
                        'FA_CD',
                        'ASSET',
                        'INSTRUMENT',
                        'FA_NM',
                        'FA_LNM',
                        'FA_KNM',
                        'AC_CD',
                        'AC_NM',
                        'AC_CD_DEPR',
                        'AC_NM_DEPR',
                        'AC_CD_EXP',
                        'AC_NM_EXP',
                        'PL_CD',
                        'PL_NM',
                        'FA_KIND_CD',
                        'ORG_ID',
                        'CHARGER',
                        'FA_DEPR_METH',
                        'FA_DEPR_RATE',
                        'FA_USE_DATE',
                        'FA_DEPR_DATE',
                        'FA_DEPR_YYYY',
                        'FA_DEPR_YY',
                        'FA_DEPR_MM',
                        'DAY_DEPR',
                        'CCY',
                        'FA_FCOST',
                        'FA_COST',
                        'FA_BEGIN_DEPR_FAMT',
                        'FA_BEGIN_DEPR_AMT',
                        'FA_DEPR_FAMT',
                        'FA_DEPR_AMT',
                        'DEPR_FAMT_DD',
                        'DEPR_AMT_DD',
                        'ACCUM_FAMT',
                        'ACCUM_AMT',
                        'REMAIN_FAMT',
                        'REMAIN_AMT',
                        'FA_STATUS',
                        'MADE_YEAR',
                        'INV_DATE',
                        'INV_NO',
                        'SERIAL_NO',
                        'VOUCHER_NO',
                        'UNIT_PRICE',
                        'FA_BUY_AMT',
                        'ORIGIN',
                        'FA_QTY',
                        'CAPACITY',
                        'MODEL',
                        'ENGINE',
                        'LOCATION',
                        'REMARK',
                        'REMARK2',
                        'PK',
                        'TAC_ABACCTCODE_PK',
                        'TAC_ABACCTCODE_PK_EXPE',
                        'TAC_ABACCTCODE_PK_DEPR',
                        'TAC_ABPL_PK',
                        'TAC_ABCENTER_PK',
                        'TCO_COMPANY_PK',
                        'TCO_ORG_PK',
                        'BOOK_RATE',
                        'SUPPLIER_ID',
                        'SUPPLIER_NM',
                        'DEPRECIATED_ENDDATE',
                        'DAY_REMAIN',
                        'FACODE_ID',
                        'SEQ',
                        'TCO_BUSPLACE_PK',
                        'FA_DEPR_DATE_ORG',
                        'UNIT'
                    ] : 
                    [
                        'ROWNUM',
                        'FA_CD',
                        'ASSET',
                        'INSTRUMENT',
                        'FA_NM',
                        'FA_LNM',
                        'FA_KNM',
                        'AC_CD',
                        'AC_NM',
                        'AC_CD_DEPR',
                        'AC_NM_DEPR',
                        'AC_CD_EXP',
                        'AC_NM_EXP',
                        'PL_CD',
                        'PL_NM',
                        'FA_KIND_CD',
                        'ORG_ID',
                        'CHARGER',
                        'FA_DEPR_METH',
                        'FA_DEPR_RATE',
                        'FA_USE_DATE',
                        'FA_DEPR_DATE',
                        'FA_DEPR_YYYY',
                        'FA_DEPR_YY',
                        'FA_DEPR_MM',
                        'DAY_DEPR',
                        'CCY',
                        'FA_FCOST',
                        'FA_COST',
                        'FA_BEGIN_DEPR_FAMT',
                        'FA_BEGIN_DEPR_AMT',
                        'FA_DEPR_FAMT',
                        'FA_DEPR_AMT',
                        'DEPR_FAMT_DD',
                        'DEPR_AMT_DD',
                        'ACCUM_FAMT',
                        'ACCUM_AMT',
                        'REMAIN_FAMT',
                        'REMAIN_AMT',
                        'FA_STATUS',
                        'MADE_YEAR',
                        'INV_DATE',
                        'INV_NO',
                        'SERIAL_NO',
                        'VOUCHER_NO',
                        'UNIT_PRICE',
                        'FA_BUY_AMT',
                        'ORIGIN',
                        'FA_QTY',
                        'CAPACITY',
                        'MODEL',
                        'ENGINE',
                        'LOCATION',
                        'REMARK',
                        'REMARK2',
                        'PK',
                        'TAC_ABACCTCODE_PK',
                        'TAC_ABACCTCODE_PK_EXPE',
                        'TAC_ABACCTCODE_PK_DEPR',
                        'TAC_ABPL_PK',
                        'TAC_ABCENTER_PK',
                        'TCO_COMPANY_PK',
                        'TCO_ORG_PK',
                        'BOOK_RATE',
                        'FACODE_ID',
                        'SEQ',
                    ]
                    "
                  />
            </v-col>
        </v-row>    
        <alert-dialog ref="alertDialog" ></alert-dialog>   
        <confirm-dialog ref="refConfirmDialog"     @onConfirm="confirmMaster" ></confirm-dialog>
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
    import GwImportExcelFile    from '@/components/control/GwImportExcelFile.vue';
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
                AccountDialog,
                GwImportExcelFile
            },
        /*############### data ##########################*/
            data: () => 
            ({ 
                btn: null,
                cbo_Company    : [],
                sel_Company    : "", 
                bizPlaceList   : [],
                lstBizPlace    : "",
                
                cbo_Assettype  : [],
                sel_Assettype  : "", 
                txt_Asset_NM   : "", 
                PK             : "",

                dxg_data       : [], 
                ARR_ITEM       : [],
                dlg_GetDPM     : false,
                listAsset      : [],
                listKind       : [],
                listDerpMethod : [],
                listStatus     : [],
                selectList     : [],
                groupidlist    : [],
                txtFrmCrt_dt   : "",
                txtToCrt_dt    : "",
                txtCrt_by      : "",
                active         : [], 
                actionProcess  : '',
                l_tac_gffa_mst : null,
                /*****Pop Up *****/
                autoSearch          : false,
                multiselect: false,
                sel_row         :-1,
                tac_gffa_mst_pk : null,
                /*****Data *****/
                //import
                // impEndCol: null,
                // imp_template_file: '',
                // imp_store_prod: '',	 	 
            }),
        /*############### created #######################*/
            async created() 
            {  
                this.getCompanyList();
                this.sel_Company = this.user.TCO_COMPANY_PK;
                const commoncode = await this._getCommonCode2(
                ["GFQC0025", "ACDF0010", "ACDF0060", "ACDF0070"],
                this.sel_Company
                );
                this.cbo_Assettype = commoncode[0];
                console.log(this.cbo_Assettype) 
                this.listKind = commoncode[1];  
                this.listDerpMethod = commoncode[2];  
                this.listStatus = commoncode[3];   
            },
        /*############### watch ######################*/
             watch:
            {
                 sel_Company(val)
                 {
                     if(val)
                     {
                        this.getGroupIDList();
                        this.getBiz_place();
                     }
                 }
            },
        /*############### computed ######################*/
            computed:
            {  
                 user() { return this.$store.getters["auth/user"] },
                 limitHeight() { return this.windowHeight-200 }, 
                 headers() {
                    const self = this;
                    return [
                        { dataField: "ROWNUM", caption: this.$t("no"), width:"120"},
                        { dataField: "FA_CD", caption: this.$t("asset_code"), width:"180"},
                        { dataField: "ASSET", caption: this.$t("ref_no"), width:"150"},			              
                        { dataField: "INSTRUMENT", caption: this.$t("asset/tool") , width:"120",
                            lookup: { 
                                dataSource: this.cbo_Assettype, 
                                displayExpr:'NAME', 
                                valueExpr: 'CODE' 
                            },
                        },

                        { dataField: "FA_NM", caption: this.$t("asset_name") , width:"180"},		              
                        { dataField: "FA_LNM", caption: this.$t("local_name"), width:"120"},		              
                        { dataField: "FA_KNM", caption: this.$t("kor_name"), width:"120"},	
                        { dataField: "AC_CD", caption: this.$t("acc_cd"), width:"100"},	 
                        { dataField: "AC_NM", caption: this.$t("acc_nm"), width:"100"},	 
                        { dataField: "AC_CD_DEPR", caption: this.$t("acc_depr_cd"), width:"100"},	

                        { dataField: "AC_NM_DEPR", caption: this.$t("acc_depr_nm"), width:"100"},
                        { dataField: "AC_CD_EXP", caption: this.$t("acc_exp_cd") , width:"180"},		              
                        { dataField: "AC_NM_EXP", caption: this.$t("acc_exp_nm"), width:"120"},	
                        { dataField: "PL_CD", caption: this.$t("pl_unit_cd"), width:"100"},	 
                        { dataField: "PL_NM", caption: this.$t("pl_unit_nm"), width:"100"},	 

                        { dataField: "FA_KIND_CD", caption: this.$t("kind"), width:"100",
                            lookup: { 
                                dataSource: this.listKind, 
                                displayExpr:'NAME', 
                                valueExpr: 'CODE' 
                            },
                        },	    
                        { dataField: "ORG_ID", caption: this.$t("department"), width:"100"},	
                        { dataField: "CHARGER", caption: this.$t("charger") , width:"180"},		              
                        { dataField: "FA_DEPR_METH", caption: this.$t("depr_method"), width:"120",
                            lookup: { 
                                dataSource: this.listDerpMethod, 
                                displayExpr:'NAME', 
                                valueExpr: 'CODE' 
                            },
                        },	
                        { dataField: "FA_DEPR_RATE", caption: this.$t("depr_rate"), width:"100"},	 

                        { dataField: "FA_USE_DATE", caption: this.$t("service_date"), width:"100", dataType: 'date', format: this.curLang.DATE_FORMAT},	
                        { dataField: "FA_DEPR_DATE", caption: this.$t("depr_date"), width:"100", dataType: 'date', format: this.curLang.DATE_FORMAT},
                        { dataField: "FA_DEPR_YYYY", caption: this.$t("estime_life(year)"), width:"100"},	 
                        { dataField: "FA_DEPR_YY", caption: this.$t("month(s)"), width:"100"},	
                        { dataField: "FA_DEPR_MM", caption: this.$t("total_month(s)"), width:"100"},	 
                        { dataField: "DAY_DEPR", caption: this.$t("day(s)"), width:"100"},

                        { dataField: "CCY", caption: this.$t("ccy"), width:"100"},	 
                        { dataField: "FA_FCOST", caption: this.$t("original_cost"), dataType: 'number', formatFloat: 2, width:"100"},	
                        { dataField: "FA_COST", caption: this.$t("original_amt"), dataType: 'number', formatFloat: 2,  width:"100"},	    
                        { dataField: "FA_BEGIN_DEPR_FAMT", caption: this.$t("begin_depr"), dataType: 'number', formatFloat: 2,  width:"100", summaryType: 'sum',},	
                        { dataField: "FA_BEGIN_DEPR_AMT", caption: this.$t("begin_depr_amt"), dataType: 'number', formatFloat: 2,  width:"100", summaryType: 'sum',},	

                        { dataField: "FA_DEPR_FAMT", caption: this.$t("monthly_depr"), dataType: 'number', formatFloat: 2,  width:"100", summaryType: 'sum',},	 
                        { dataField: "FA_DEPR_AMT", caption: this.$t("monthly_depr_amt"), dataType: 'number', formatFloat: 2,  width:"100", summaryType: 'sum',},	 
                        { dataField: "DEPR_FAMT_DD", caption: this.$t("daily_depr"), dataType: 'number', formatFloat: 2,  width:"100", summaryType: 'sum',},	    
                        { dataField: "DEPR_AMT_DD", caption: this.$t("daily_depr_amt"), dataType: 'number', formatFloat: 2,  width:"100", summaryType: 'sum',},	    
                        { dataField: "ACCUM_FAMT", caption: this.$t("accum_depr"), dataType: 'number', formatFloat: 2,  width:"100", summaryType: 'sum',},	  

                        { dataField: "ACCUM_AMT", caption: this.$t("accum_depr_amt"), dataType: 'number', formatFloat: 2,  width:"100", summaryType: 'sum',},  
                        { dataField: "REMAIN_FAMT", caption: this.$t("remain_depr"), dataType: 'number', formatFloat: 2,  width:"100", summaryType: 'sum',},	       
                        { dataField: "REMAIN_AMT", caption: this.$t("remain_depr_amt"), dataType: 'number', formatFloat: 2,  width:"100", summaryType: 'sum',},	  
                        { dataField: "FA_STATUS", caption: this.$t("status"), width:"120",
                            lookup: { 
                                dataSource: this.listStatus, 
                                displayExpr:'NAME', 
                                valueExpr: 'CODE' 
                            },
                        },
                        
                        { dataField: "MADE_YEAR", caption: this.$t("prod_year"), width:"100"},	 
                        { dataField: "INV_DATE", caption: this.$t("inv_date"), width:"100", dataType: 'date', format: this.curLang.DATE_FORMAT },	 
                        { dataField: "INV_NO", caption: this.$t("inv_no"), width:"100"},	 
                        { dataField: "SERIAL_NO", caption: this.$t("serial_no"), width:"100"},	 
                        { dataField: "VOUCHER_NO", caption: this.$t("voucher_no"), width:"100"},

                        { dataField: "UNIT_PRICE", caption: this.$t("price"), dataType: 'number', formatFloat: 2, width:"100"},	 
                        { dataField: "FA_BUY_AMT", caption: this.$t("amount"), dataType: 'number', formatFloat: 2, width:"100"},	 
                        { dataField: "ORIGIN", caption: this.$t("origin"), width:"100"},	 
                        { dataField: "FA_QTY", caption: this.$t("quantity"), dataType: 'number', formatFloat: 2, width:"100"},	 
                        { dataField: "CAPACITY", caption: this.$t("capacity"), width:"100"},

                        { dataField: "MODEL", caption: this.$t("model"), width:"100"},	 
                        { dataField: "ENGINE", caption: this.$t("engine_no"), width:"100"},	 
                        { dataField: "LOCATION", caption: this.$t("location"), width:"100"},	 
                        { dataField: "REMARK", caption: this.$t("description"), width:"100"},	 
                        { dataField: "REMARK2", caption: this.$t("local_description"), width:"100"},
                        
                        { dataField: "BOOK_RATE", caption: this.$t("book_rate"), dataType: 'number', formatFloat: 2, width:"100"},	 
                        { dataField: "SUPPLIER_ID", caption: this.$t("supplier_id"), width:"100"},	 
                        { dataField: "SUPPLIER_NM", caption: this.$t("supplier_nm"), width:"100"},	 
                        { dataField: "DEPRECIATED_ENDDATE", caption: this.$t("depreciated(end_date)"), width:"100", dataType: 'date', format: this.curLang.DATE_FORMAT},	 
                        { dataField: "DAY_REMAIN", caption: this.$t("remain_day"), width:"100"},
                        { dataField: "FACODE_ID", caption: this.$t("group_id"), width:"100",
                            lookup: { 
                                dataSource: this.groupidlist, 
                                displayExpr:'FACODE_NM', 
                                valueExpr: 'FACODE_ID' 
                            },
                        },
                        { dataField: "SEQ", caption: this.$t("group_seq"), width:"100"},	 
                        { dataField: "FA_DEPR_DATE_ORG", caption: this.$t("org_date"), width:"100", dataType: 'date', format: this.curLang.DATE_FORMAT},
                        { dataField: "CRT_DT", caption: this.$t("crt_date"), width:"100", dataType: 'date', format: this.curLang.DATE_FORMAT},	    
                        { dataField: "CRT_BY", caption: this.$t("crt_by"), width:"100"},	              	                 
                    ]
                },  
            },
        /*############### mounted #######################*/
            mounted() 
            {    
                this.sel_Company = this.user.TCO_COMPANY_PK;
                 const seft = this;   
            }, 
        /*############### methods #######################*/
            methods: 
            {   
                    OnClick(e) 
                    {   
                        this.sel_row = e.rowIndex;    
                    }, 
                    async getCompanyList()
                    { 
                        const dso = { type: "list", selpro: "sys_sel_list_company", para: [this.user.PK] };
                        const result = await this._dsoCall(dso, "select", false); 
                        if (result) 
                        {
                            this.cbo_Company = result;
                            this.sel_Company = this.cbo_Company[0].PK;
                        } 
                        else 
                        {
                            this.cbo_Company = [];
                            this.sel_Company =  "";
                        }
                    },
                     async getGroupIDList()
                    { 
                        const dso = { type: "list", selpro: "AC_SEL_6070070_GROUPID", para: [this.sel_Company] };
                        this.groupidlist = await this._dsoCall(dso, 'select', false)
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
                    /*************on Process Confirm*******************/
                     onClickButton(action) {

                        this.actionProcess = action;
                        this.actionDialog = true;
                        //console.log(this.active);
                        switch(action)
                        { 
                            case 'btnOnSearch':
                                this.$refs.gridData.loadData();
                            break;
                            case 'btnAddNew':
                                this.$refs.gridData.reRender();
                                this.$refs.gridData.addRowStruct({
                                    ROWNUM                    : this.$refs.gridData.getDataSource().length + 1,
                                    FA_CD                     : "", 
                                    ASSET                     : "",				
                                    INSTRUMENT                : "",
                                    FA_NM                     : "",
                                    FA_LNM                    : "",
                                    FA_KNM                    : "",
                                    AC_CD                     : "",
                                    AC_NM                     : "",
                                    AC_CD_DEPR                : "",
                                    AC_NM_DEPR                : "",
                                    AC_CD_EXP                 : "",
                                    AC_NM_EXP                 : "",
                                    PL_CD                     : "",
                                    PL_NM                     : "",
                                    FA_KIND_CD                : "",
                                    CHARGER                   : "",
                                    FA_DEPR_METH              : "",
                                    FA_DEPR_RATE              : "",
                                    FA_USE_DATE               : "",
                                    FA_DEPR_DATE              : "",
                                    FA_DEPR_YYYY              : "",
                                    FA_DEPR_YY                : "",
                                    FA_DEPR_MM                : "",
                                    DAY_DEPR                  : "",
                                    CCY                       : "",
                                    FA_FCOST                  : 0,
                                    FA_COST                   : 0,
                                    FA_BEGIN_DEPR_FAMT        : 0,
                                    FA_BEGIN_DEPR_AMT         : 0,
                                    FA_DEPR_FAMT              : 0,
                                    FA_DEPR_AMT               : 0,
                                    DEPR_FAMT_DD              : 0,
                                    DEPR_AMT_DD               : 0,
                                    ACCUM_FAMT                : 0,
                                    ACCUM_AMT                 : 0,
                                    REMAIN_FAMT               : 0,
                                    REMAIN_AMT                : "",
                                    FA_STATUS                 : "",
                                    MADE_YEAR                 : "",
                                    INV_DATE                  : "",            
                                    INV_NO                    : "",
                                    SERIAL_NO                 : "",
                                    VOUCHER_NO                : "",
                                    UNIT_PRICE                : "",
                                    FA_BUY_AMT                : 0,
                                    ORIGIN                    : 0,
                                    FA_QTY                    : 0,
                                    CAPACITY                  : "",
                                    MODEL                     : "",
                                    ENGINE                    : "",
                                    LOCATION                  : "",
                                    REMARK                    : "",
                                    REMARK2                   : "",
                                    PK                        : 0,   
                                    TAC_ABACCTCODE_PK         : 0,  
                                    TAC_ABACCTCODE_PK_EXPE    : 0,  
                                    TAC_ABACCTCODE_PK_DEPR    : 0,  
                                    TAC_ABPL_PK               : 0,  
                                    TAC_ABCENTER_PK           : 0,  
                                    TCO_COMPANY_PK            : this.sel_Company,  
                                    TCO_ORG_PK                : 0,  
                                    BOOK_RATE                 : 0,  
                                    SUPPLIER_PK               : 0,  
                                    DEPRECIATED_ENDDATE       : "",      
                                    DAY_REMAIN                : "",  
                                    CRT_BY                    : "", 
                                    CRT_DT                    : "", 
                                    TAC_GFFACODE_PK           : "", 
                                    SEQ                       : 0, 
                                    TCO_BUSPLACE_PK           : this.lstBizPlace,
                                    FA_DEPR_DATE_ORG           : "",
                                    SOURCE                    : "", 
                                });
                               // this.confirmMaster(); 
                            break;
                            case 'btnSave':
                                this.btn = "btn1";
                                this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_to_save"));
                            break;
                            case 'btnDelete':
                                this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_to_delete"));
                            break;
                            case 'btnUpdAll':
                                this.btn = "btn2";
                                this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_update_all")); 
                            break;
                            case 'btnDeleteAll':
                                this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_to_delete_all_you_choose_from " + this.txtFrmCrt_dt + "to" + this.txtToCrt_dt + "?"));
                            break;
                            case 'btnPrint':
                                this.OnPrint();
                            break;
                        }
                    },
                    async confirmMaster() {
                        if (this.actionProcess == 'btnSave')
                        {
                            //this.ON_SAVE()
                            this.$refs.gridData.saveData();
                        }
                        if (this.actionProcess == 'btnUpdAll')
                        {
                            this.$refs.gridData.saveData();
                        } 
                        if (this.actionProcess === 'btnDelete') 
                        {
                            
                            this.$refs.gridData.deleteRows();
                        }
                        if (this.actionProcess == 'btnDeleteAll')
                        {
                            const dso = {
                                type: "process",
                                updpro: "AC_PRO_6070070_1",
                                para: [this.l_tac_gffa_mst, this.sel_Assettype, this.sel_Company, this.lstBizPlace],
                            };
                            const result = await this._dsoCall(dso, "process", false);
                            if (result != undefined && result && result[0].STATUS) {
                                this.showNotification(
                                        "success",
                                        this.$t(result[0].STATUS),
                                        "",
                                        5000
                                    );
                                this.onClickButton('btnOnSearch');
                            }
                        } 
                    },
                    onAfterImport(obj) {
                        this.onClickButton('btnOnSearch'); 
                    },
                    // async onReport(){
                    //     try {
                    //         this.processingDialog = true;
                    //         var res = await this.$axios.$get("/report/rpt6070070/rpt6070070_1", {
                    //             responseType: "blob",
                    //             params: {
                    //                 para: [{COMPANY: this.sel_Company, ASSET_TYPE : this.sel_Assettype, ASSET_TYPE : this.txt_Asset_NM }]
                    //             }
                    //         });

                    //         if (res) {
                    //         this.processingDialog = false;
                    //         this.showNotification(
                    //             "success",
                    //             this.$t("export_report_successful"),
                    //             "",
                    //             4000
                    //         );
                    //         let blob = new Blob([res], {
                    //             type:
                    //             "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                    //         });
                    //         let url = window.URL.createObjectURL(blob);
                    //         //console.log(url)
                    //         window.open(url);
                    //         } else {
                    //         this.processingDialog = false;
                    //         this.showNotification(
                    //             "danger",
                    //             this.$t("fail_to_export_report"),
                    //             "",
                    //             4000
                    //         );
                    //         }
                    //     } catch (e) {
                    //         this.processingDialog = false;
                    //         this.showNotification("danger", e.message, "", 4000);
                    //     }
                    // },
                    async OnPrint(){
                    const cbo_ReportExcel =  await this._getCommonCode('ACRPT01', this.sel_Company);  
                    var company_info = this.cbo_Company.find(x => x.PK == this.sel_Company);
                    var report_info = cbo_ReportExcel.find(x => x.CODE == "6070070");
                        if(report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined)
                        { 
                            var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
                            this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR );
                            return;
                        }
                        var param =  
                        [
                            {   P_RPT_ID: report_info.VAL1, P_RPT_URL: report_info.VAL2, P_RPT_FILE: report_info.VAL3,
                                P_COMP_ID: company_info.PARTNER_ID, P_COMP_NM: company_info.TEXT, P_COMP_TAX: company_info.TAX_CODE, P_COMP_ADD: company_info.ADDR1,
                                P_COMPANY: this.sel_Company, P_ASSET_NM: this.txt_Asset_NM, P_ASSET_TYPE: this.sel_Assettype
                            }
                        ];
                        var file_nm = report_info.VAL1+"_"+report_info.VAL3+"_"+this.user.USER_ID+".xlsx";
                        var url_path = "/report/"+  report_info.VAL1 + "/" + report_info.VAL3;
                            try 
                            {  
                            const result = await this.$axios.$get(url_path, { responseType : "blob", params: {para: param}});  
                            if (result) 
                            {  
                                this._ExcelSaveAs(result, file_nm); 
                            }
                            else 
                            { 
                                this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
                            }
                        }  
                        catch (e) 
                        { 
                            this.showNotification("danger", e.message, "", 4000);
                        }
                    }
            } 
    };
/*==================================================================== END export default  ========================================================================================*/ 
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
 
