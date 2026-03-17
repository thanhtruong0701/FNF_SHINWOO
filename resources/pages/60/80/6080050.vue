<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
    <v-container fluid class="pa-0" v-resize="onResize">  
        <v-row no-gutters class=" pl-2 pt-2"> 
            <v-col cols="4">
                 <v-row  no-gutters  class="pb-2"> 
                    <v-col cols="12" >  
                        <v-card >  
                            <v-row  no-gutters class="pl-3 pr-3 pt-3 pb-3">   
                                <v-col cols="12"  >
                                    <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-value="PK" item-text="TEXT" />
                                </v-col>
                            </v-row> 
                            <v-row  no-gutters class="pl-3 pr-3 pt-3 pb-3">   
                                <v-col cols="12">
                                    <BaseInput :label="$t('pl_code')" v-model="txtPl_CodeName" />
                                </v-col>
                            </v-row>
                            <v-row  no-gutters class="pl-3 pr-3 pt-3 pb-3">   
                                <v-col cols="12">
                                    <BaseInput :label="$t('criteria')" v-model="txtCriteria" />
                                </v-col>
                            </v-row>
                            <v-row  no-gutters class="pl-3 pt-3 pr-3 pb-3">  
                                <v-col cols="4"  class="pl-1 " >  
                                    <BaseDatePicker v-model="from_month" :label="$t('from_month')" month default></BaseDatePicker>
                                </v-col>  
                                <v-col cols="4"  class="pl-1 " >  
                                    <BaseDatePicker v-model="to_month" :label="$t('to_month')" month default></BaseDatePicker>
                                </v-col>  
                                <v-col cols="4" class="pl-1" >
                                     <div class="d-flex justify-end">
                                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="getLeftData()" :disabled="isProcessing" />
                                    </div>
                                </v-col>
                            </v-row>  
                        </v-card>
                    </v-col>
                 </v-row>
                 <v-row> 
                     <DataGridView
                        ref="grdMstLeft"
                        :max_height="limitHeight"
                        :header="[
                            {
                                dataField: 'SEQ',
                                caption: this.$t('seq'),
                                allowEditing: false
                            },
                            {
                                dataField: 'STD_YM',
                                caption: this.$t('month'),
                                allowEditing: false,
                                dataType: 'date'
                            },
                            {
                                dataField: 'CRITERIA',
                                caption: this.$t('criteria'),
                                allowEditing: false
                            },
                            {
                                dataField: 'CRITERIA_NAME',
                                caption: this.$t('criteria_nm'),
                                allowEditing: false,
                            },
                           {
                                dataField: 'PL_NM',
                                caption: this.$t('common_pl'),
                                allowEditing: false,
                            }
                        ]" 
                        sel_procedure="AC_SEL_6080050_SEARCH"
                        select_mode="MultipleHideBox"
                        :auto_load="false"
                        :filter_paras="[
                            this.sel_Company,
                            this.txtPl_CodeName,
                            this.txtCriteria,
                            this.from_month,
                            this.to_month,
                        ]"
                        @cellClickData="onCellClickGridLeft"
                        @is_process="isProcessing = $event"
                    />
                 </v-row>
            </v-col>
            <v-col cols="8" class="pl-5">
                <v-card class="pa-0">
                    <v-row  no-gutters  class="pb-2">
                        <v-col cols="12">
                            <v-row dense>
                                <v-col cols="12" align="right">
                                    <div class="d-flex justify-end">
                                        <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButtonMST('btnAddNewMaster')" :disabled="isProcessing" />
                                        <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButtonMST('btnSaveMaster')" :disabled="isProcessing" />
                                        <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButtonMST('btnDeleteMaster')" :disabled="isProcessing" />
                                        <BaseButton icon_type="process" :btn_text="$t('conform')" @onclick="onClickButtonMST('btnConfirmMaster')" :disabled="isProcessing" />
                                        <BaseButton icon_type="process" :btn_text="$t('cancel')" @onclick="onClickButtonMST('btnCancelMaster')" :disabled="isProcessing" />
                                        <BaseButton icon_type="copy" :btn_text="$t('copy')" @onclick="onClickButtonMST('btnCopyMaster')" :disabled="isProcessing" />
                                    </div>
                                </v-col>
                            </v-row> 
                             <v-row no-gutters class="pl-5 pb-2">
                                <v-col cols="12">
                                    <b style="color:red; " >{{$t('')}} {{ mstData.STATUS }}</b>
                                </v-col>
                            </v-row> 
                            <v-row no-gutters class="pl-5 pb-2">
                                 <v-col cols="6"  >
                                    <BaseSelect :label="$t('company')" v-model="mstData.TCO_COMPANY_PK" :lstData="cbo_Company1" item-value="PK" item-text="TEXT" />
                                </v-col>
                            </v-row> 
                            <v-row no-gutters class="pl-5 pb-2">
                                <v-col cols="4">
                                    <BaseSelect :label="$t('criteria')" v-model="mstData.CRITERIA" :lstData="typeCriteria" item-value="CODE" item-text="NAME" />
                                </v-col>
                                <v-col cols="2" class="pl-2">
                                    <BaseInput :label="$t('')" v-model="mstData.CRITERIA_UNIT" />
                                </v-col>
                                <v-col cols="2" class="pl-5">
                                    <BaseDatePicker v-model="mstData.STD_YM" :label="$t('month')" month default></BaseDatePicker>
                                </v-col>
                                <v-col cols="4" class="pl-5 pr-5">
                                    <BaseInput :label="$t('crt_by')" v-model="mstData.CRT_BY" />
                                </v-col>
                            </v-row> 
                            <v-row no-gutters class="pl-5 pb-2">
                                <v-col cols="4">
                                    <BaseInput :label="$t('total_qty')" v-model="mstData.TOTAL_QTY" number/>
                                </v-col>
                                <v-col cols="4" class="pl-5">
                                    <BaseInput :label="$t('sum_detail')" v-model="mstData.SUM_DETAIL_QTY" number/>
                                </v-col>
                                <v-col cols="4" class="pl-5 pr-5">
                                    <BaseInput :label="$t('gap')" v-model="mstData.GAP" number/>
                                </v-col>
                            </v-row> 
                        </v-col>
                    </v-row>
                    <v-row dense>
                        <v-col cols="12" align="right">
                            <div class="d-flex justify-end">
                                <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButtonDTL('btnAddNewD')" :disabled="isProcessing" />
                                <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButtonDTL('btnSaveD')" :disabled="isProcessing" />
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButtonDTL('btnDeleteD')" :disabled="isProcessing" />
                            </div>
                        </v-col>
                    </v-row> 
                    <v-row  class="pl-5"> 
                        <DataGridView
                            ref="grdDetail"
                            :max_height="limitHeight_DTL"
                            :header="[
                                {
                                    dataField: 'SEQ',
                                    caption: this.$t('seq'),
                                    allowEditing: false
                                }, 
                                {
                                    dataField: 'TAC_CRITERIA_M_PK',
                                    caption: this.$t('pk_mst'),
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
                                    allowEditing: false
                                },
                                {
                                    dataField: 'QTY',
                                    caption: this.$t('qty'),
                                    dataType: 'number',
                                    allowEditing: true,
                                    formatFloat: 0,
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'RATIO',
                                    caption: this.$t('ratio'),
                                    allowEditing: true,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'REMARK',
                                    caption: this.$t('remark'),
                                    allowEditing: true
                                }
                            ]" 
                            sel_procedure="AC_SEL_6080050_DTL"
                            :filter_paras="[
                                this.mstData.PK
                            ]"
                            upd_procedure="AC_UPD_6080050_DTL"
                            :update_paras="[
                                'PK',
                                'TAC_CRITERIA_M_PK',
                                'SEQ',
                                'PL_CD',
                                'PL_NM',
                                'TAC_ABPL_PK',
                                'QTY',
                                'RATIO',
                                'REMARK',
                                ]"
                            select_mode="MultipleHideBox"
                            :auto_load="false"
                            @is_process="isProcessing = $event"
                            @cellDblClick="openDialog"
                        />
                    </v-row> 
                </v-card>
            </v-col>
        </v-row>    
        <alert-dialog ref="alertDialog" ></alert-dialog>  
        <confirm-dialog ref="refConfirmDialog"  @onConfirm="confirmMaster"></confirm-dialog>
        <cost-center-dialog ref="refPLCenter" :companyPK="user.TCO_COMPANY_PK" @returnData="callBackPLCenter"></cost-center-dialog>
    </v-container>   
</template>
<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>  
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
    import ConfirmDialog                    from "@/components/dialog/ConfirmDialog";  
    import AlertDialog                      from "@/components/dialog/AlertDialog";  
    import DatePicker                       from '@/components/control/DatePicker';
    import DateControl                      from '@/components/control/DateControl';
    import NumberControl                    from '@/components/control/NumberControl.vue';
    import AccountDialog                    from "@/components/dialog/AccountDialog";
    import CostCenterDialog                 from '@/components/dialog/CostCenterDialog';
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
                AccountDialog,
                CostCenterDialog,
            },
        /*############### data ##########################*/
            data: () => 
            ({  
                //Grid left
                sel_Company : "",
                cbo_Company :[],
                txtPl_CodeName : "",
                txtCriteria : "",
                from_month : "",
                to_month  : "",

                //Grid right master
                cbo_Company1 : [],
                typeCriteria : [],
                mstData: {},
                mstParas:[],


            }),
        /*############### created #######################*/
            async created() 
            {  
                this.getListCodes();
                this.initPara();
                this.initMasterData();
            },
        /*############### watch ######################*/
            watch:
            {
                "mstData.CRITERIA"(val) {
                    console.log(val)
                    if (val) {
                       this.getCRI_UNIT(val);
                    }
                },
            },
        /*############### computed ######################*/
            computed:
            {  
                 user() { return this.$store.getters["auth/user"] },
                 limitHeight() { return this.windowHeight-350 },  
                 
                 limitHeight_DTL() { return this.windowHeight-330 }, 
            },
        /*############### mounted #######################*/
            mounted() 
            {    
                this.sel_Company = this.user.TCO_COMPANY_PK; 
                //this.mstData.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK; 
            }, 
        /*############### methods #######################*/
            methods: 
            {   
                async getListCodes() {
                    const dso = { type: "list", selpro: "SYS_SEL_LIST_COMPANY", para: [this.user.PK] };
                        const result = await this._dsoCall(dso, "select", false); 
                        if (result) 
                        {
                            this.cbo_Company = result; 
                            this.cbo_Company1 = result; 
                            this.sel_Company = this.cbo_Company[0].PK;
                        } 
                        else 
                        {
                            this.cbo_Company = []; 
                            this.cbo_Company1 = []; 
                            this.sel_Company = "";
                        }

                    const commoncode = await this._getCommonCode2(
                    ["A1400002"],
                    this.sel_Company
                    );
                    this.typeCriteria = commoncode[0];
                     this.typeCriteria .forEach(e => {
                        this.mstData.CRITERIA_UNIT = e.VAL2;
                    });
                },
                 async getCRI_UNIT(val) {
                    let l_criteria_code = val;
                    const dso = { type: "list", selpro: "AC_SEL_6080050_CRI_UNIT", para: [l_criteria_code] };
                        const result = await this._dsoCall(dso, "select", false); 
                        this.mstData.CRITERIA_UNIT = result.VAL2;
                        console.log(this.mstData.PK)
                    
                },
                async getLeftData()
                { 
                    this.$refs.grdMstLeft.loadData();
                },  
                onRowPrepared(e) {
                    if (e.rowType == "data") {
                        e.rowElement.style.backgroundColor = e.data.COLOR_CD;
                    } else if (e.rowType == "header") {
                        e.rowElement.classList.add("primary-gradient");
                    }
                },
                async onClickButtonMST(obj){
                        switch(obj){
                        case 'btnAddNewMaster':
                            console.log('test');
                            this.initMasterData();
                            this.$refs.grdDetail.Clear();
                        break;
                        case 'btnSaveMaster':
                            if (this.mstData._rowstatus != "i" && this.mstData._rowstatus != "d") {
                                    this.mstData._rowstatus = "u";
                                    this.$refs.grdDetail.saveData();
                                }
                                const dso = {
                                    type: "control",
                                    selpro: "AC_SEL_6080050_CTRL_MST",
                                    updpro: "AC_UPD_6080050_CTRL_MST",
                                    para: [this.mstData.PK],
                                    elname: this.mstParas,
                                    data: this.mstData,
                                };
                            let row = await this._dsoCall(dso, "update", true);
                            if (row) {
                                this.mstData = { ...row };
                                await this.$refs.grdMstLeft.loadData();
                            }
                        break;
                        case'btnDeleteMaster':
                            if (!this.mstData.PK) {
                                return this.showNotification(
                                    "warning",
                                    this.$t("please_save_data_firstly"),
                                    "",
                                    5000
                                );
                            }
                            this.action = "delete";
                            this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_delete_this_slip"));
                        break;
                        case'btnConfirmMaster':
                            if (!this.mstData.PK) {
                                return this.showNotification(
                                    "warning",
                                    this.$t("please_save_data_firstly"),
                                    "",
                                    5000
                                );
                            }
                            this.action = "confirm";
                            this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_confirm_this_slip"));
                        break;
                        case'btnCancelMaster':
                            if (!this.mstData.PK) {
                                return this.showNotification(
                                    "warning",
                                    this.$t("please_save_data_firstly"),
                                    "",
                                    5000
                                );
                            }
                            this.action = "cancel";
                            this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_cancel_this_slip"));
                        break;
                        case'btnCopyMaster':
                            if (!this.mstData.PK) {
                                return this.showNotification(
                                    "warning",
                                    this.$t("please_save_data_firstly"),
                                    "",
                                    5000
                                );
                            }
                            this.action = "copy";
                            this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_copy_this_slip"));
                        break;
                    }
                },
                async confirmMaster() {
                    if(this.action == "delete") {
                            this.mstData._rowstatus = "d";
                        const dso = {
                                type: "control",
                                selpro: "AC_SEL_6080050_CTRL_MST",
                                updpro: "AC_UPD_6080050_CTRL_MST",
                                para: [this.mstData.PK],
                                elname: this.mstParas,
                                data: this.mstData,
                        };
                        let row = await this._dsoCall(dso, "update", false);
                        this.initMasterData();
                        await this.$refs.grdMstLeft.loadData();
                        
                    }
                    if (this.action == "confirm") {
                        if (!this.mstData.PK) {
                            return this.showNotification(
                                "warning",
                                this.$t("please_save_data_firstly"),
                                "",
                                5000
                            );
                        }
                        const dso = {
                            type: "process",
                            updpro: "AC_PRO_6080050_CONFIRM",
                            para: [this.mstData.PK]
                        };
                        const result = await this._dsoCall(dso, "process", false);
                        if (result) {
                            this.showNotification(
                                "success",
                                this.$t("confirm_sucessfull"),
                                "",
                                5000
                            );
                            this.searchMaster(this.mstData.PK);
                        }
                    } else if (this.action == "cancel") {
                        const dso = {
                            type: "process",
                            updpro: "AC_PRO_6080050_CANCEL",
                            para: [this.mstData.PK]
                        };
                        const result = await this._dsoCall(dso, "process", false);
                        if (result != undefined && result && result[0].STATUS) {
                            this.showNotification(
                                "success",
                                this.$t(result[0].STATUS),
                                "",
                                5000
                            );
                            this.searchMaster(this.mstData.PK);
                        }
                    } else if (this.action == "copy") {
                        const dso = {
                            type: "process",
                            updpro: "AC_PRO_6080050_COPY",
                            para: [this.mstData.PK]
                        };
                        const result = await this._dsoCall(dso, "process", false);
                        if (result != undefined && result && result[0].PK > 0) {
                            this.showNotification(
                                "success",
                                this.$t("copy_sucessfull"),
                                "",
                                5000
                            );
                            this.searchMaster(result[0].PK);
                        }
                    } 
                },
                async onCellClickGridLeft(item) {
                    await this.searchMaster(item.PK);
                },
                async searchMaster(p_tac_bg_inforh_pk) {
                    const dso = {
                        type: "control",
                        selpro: "AC_SEL_6080050_CTRL_MST",
                        para: [p_tac_bg_inforh_pk],
                    };
                    let row = await this._dsoCall(dso, "select", false);
                        if (row) {
                            this.mstData = { ...row };
                            await this.$refs.grdDetail.loadData([p_tac_bg_inforh_pk]);
                            this.OnSum();
                        }
                },
                async onClickButtonDTL(obj){
                        switch(obj){
                        case 'btnAddNewD':
                            if ( this.mstData.PK == 0 || this.mstData.PK == '' || this.mstData.PK == 'null') {
                                return this.showNotification(
                                "warning",
                                this.$t("PLS_CHOOSE_ONE_ROW_MASTER"),
                                "",
                                1000
                                );
                            }
                            this.$refs.grdDetail.reRender();
                           // this.$refs.transTypeDialog2.dialogIsShow = true;
                            this.$refs.grdDetail.addRowStruct({
                                PK          : "",
                                SEQ         : this.$refs.grdDetail.getDataSource().length + 1,
                                PL_CD       : "",
                                PL_NM       : "",
                                REMARK      : "",
                                U_PRICE     : 0,
                                QTY         : 0,
                                RATIO       : 0,
                                TAC_CRITERIA_M_PK :  this.mstData.PK
                            });
                            
                        break;
                        case 'btnSaveD': 
                            this.$refs.grdDetail.saveData();
                            this.OnSum();
                        break;
                        case'btnDeleteD':
                            this.$refs.grdDetail.deleteRows();
                        break;
                    }
                },
                /*-------openDialog ---------------*/
                openDialog(row)
                {
                    this.itemClickRow = row;
                    if (row.column.dataField == "PL_CD" || row.column.dataField == "PL_NM") {
                        this.$refs.refPLCenter.dialogIsShow = true;
                        this.selectedRow = { ...row };
                    }
                },
                callBackPLCenter(item) 
                {
                        console.log(item)
                        this.$refs.grdDetail.setCellValue(
                            "PL_CD",
                            item.CODE,
                            this.itemClickRow.data.PK
                        );
                        this.$refs.grdDetail.setCellValue(
                            "PL_NM",
                            item.PL_NM,
                            this.itemClickRow.data.PK
                        );
                        this.$refs.grdDetail.setCellValue(
                            "TAC_ABPL_PK",
                            item.PK,
                            this.itemClickRow.data.PK
                        );
                        this.$refs.grdDetail.setValueColumnIfNull("TAC_ABPL_PK", item.PK);
                        this.$refs.grdDetail.setValueColumnIfNull("PL_CD", item.TR_TYPE);
                        this.$refs.grdDetail.setValueColumnIfNull("PL_NM", item.TR_TPNM);
                },
                OnSum(){
                    setTimeout(() => {
                        var dxg_item = this.$refs.grdDetail.getDataSource(); 
                                console.log(dxg_item);
                                var l_qty = 0;
                                this.mstData.SUM_DETAIL_QTY = l_qty;
                                dxg_item.forEach(item => {
                                    l_qty = l_qty + Number(item.QTY);
                            }); 
                            this.mstData.SUM_DETAIL_QTY = l_qty;
                             console.log(this.mstData.SUM_DETAIL_QTY);
                            this.mstData.GAP = this.mstData.TOTAL_QTY - this.mstData.SUM_DETAIL_QTY;
                    }, 500);
                },
                initPara() {
                    this.mstParas = [
                        "_rowstatus",				
                        "PK", 					
                        "TCO_COMPANY_PK", 	
                        "PL_CD",		
                        "PL_NM",
                        "TAC_ABPL_PK",
                        "CRITERIA",
                        "CRITERIA_UNIT",
                        "STD_YM",
                        "TOTAL_QTY",
                    ];
                },
                initMasterData() {
                    this.mstData = {
                        _rowstatus: "i",
                        PK: "",
                        TCO_COMPANY_PK : this.mstData.TCO_COMPANY_PK,
                        PL_CD: "",
                        PL_NM: "",
                        TAC_ABPL_PK: "",
                        CRITERIA: this.mstData.CRITERIA,
                        CRITERIA_UNIT:this.mstData.CRITERIA_UNIT,
                        STD_YM:"",
                        TOTAL_QTY : 0,
                        SUM_DETAIL_QTY : 0,
                        GAP : 0,
                        STATUS: "",
                        CRT_BY: "",
                };
            },
        } 
    };
/*==================================================================== END export default  ========================================================================================*/ 
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
 
