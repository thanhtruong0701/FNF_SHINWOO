<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
    <v-container fluid class="pa-0" v-resize="onResize"> 
        <v-row no-gutters>
            <v-col cols="12">
                <v-card>
                    <v-row>
                        <v-col cols="3" class="pl-5"> 
                            <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="cbo_company" item-value="PK" item-text="TEXT" />
                        </v-col>
                        <v-col cols="3" class="pl-2">
                            <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-value="PK" item-text="TEXT" />
                        </v-col>
                        <v-col cols="3" class="pl-2"> 
                            <BaseInput outlined :label="$t('ex_rate')" v-model="txtExRate"/>
                        </v-col>  
                        <v-col cols="3" class="pl-2"> 
                            <div class="d-flex justify-end">
                                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnOnSearchR')" :disabled="isProcessing" />  
                                <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="false" @onclick="onClickButton('btnAddNewR')"/> 
                                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="false"  @onclick="onClickButton('btnSaveR')"/>                                                                           
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="false"  @onclick="onClickButton('btnDeleteR')"/> 
                            </div>
                        </v-col>  
                    </v-row>  
                    <v-row>
                        <v-col cols="1" class="pl-5"> 
                            <BaseDatePicker outlined :label="$t('month')" month v-model="dt_month" default></BaseDatePicker>
                        </v-col> 
                        <v-col cols="2" class="pl-2"> 
                            <BaseSelect outlined :label="$t('ware_house')" v-model="lstWareHouse" :lstData="wareHouseList" item-value="CODE" item-text="NAME" />
                        </v-col>
                        <!-- Acc Code -->
                        <v-col cols="3" class="pl-2">
                            <v-text-field outlined dense hide-details readonly @dblclick="openAccountDialog" :label="$t('acc_code')" v-model="txtAccountName">
                                <template v-slot:append>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog">mdi-window-restore</v-icon>
                                        </template>
                                        <span>{{ $t('show_account', 'common') }}</span>
                                    </v-tooltip>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="onClearACC">mdi-eraser</v-icon>
                                        </template>
                                        <span>{{ $t('reset', 'common') }}</span>
                                    </v-tooltip>
                                </template>
                            </v-text-field>
                        </v-col>
                        <!-- PL Unit -->
                       <v-col cols="3" class="pl-2">
                            <v-text-field outlined dense hide-details readonly :placeholder="$t('doubleclick_to_get_data')" @dblclick="openPlCenterDialog"  :label="$t('pl_code')" v-model="txtPLNM"  @keypress.enter="onSearch">
                                <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme" @click="openPlCenterDialog">mdi-window-restore</v-icon>
                                    </template>
                                    <span>{{ $t('show_common_pl') }}</span>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme" @click="onClearPL">mdi-eraser</v-icon>
                                    </template>
                                    <span>{{ $t('reset') }}</span>
                                </v-tooltip>
                                </template>
                            </v-text-field>
                        </v-col>
                        <v-col cols="3" class="pl-2" v-show="showImp=='true'">
                            <GwImportExcelFile 
                                :label="$t('import_excel')" 
                                :impTempFile="'report/60/85/imp_6085190_ITEM_OB.xlsx'" 
                                :impProc="'AC_IMP_6085190_ITEM_OB_NOCACHE'" 
                                :impStartRow="4" 
                                :impEndCol="12"
                                :impAddParam="[selectedCompany, lstBizPlace, dt_month, this.key_gridleft, this.l_ac_cd, this.l_ac_nm]">
                                @onAfterImport="onAfterImport"
                            </GwImportExcelFile>
                        </v-col>
                    </v-row> 
                    <v-row>
                        <v-col cols="3" class="pl-5"> 
                            <BaseInput outlined :label="$t('openning_amt')" v-model="txtOpenningAmt" disabled number/>
                        </v-col>  
                        <v-col cols="3" class="pl-2"> 
                            <BaseInput outlined :label="$t('balance_amt')" v-model="txtBalanceAmt" disabled number/>
                        </v-col> 
                        <v-col cols="3" class="pl-2">
                            <v-text-field outlined dense hide-details readonly :placeholder="$t('doubleclick_to_get_data')" :label="$t('item')" @dblclick="openGroupItemtDialog" v-model="txtItemName">
                                <template v-slot:append>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="openGroupItemtDialog">mdi-window-restore</v-icon>
                                        </template>
                                        <span>{{ $t('show_item') }}</span>
                                    </v-tooltip>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="onClearItem">mdi-eraser</v-icon>
                                        </template>
                                        <span>{{ $t('reset') }}</span>
                                    </v-tooltip>
                                </template>
                            </v-text-field>
                        </v-col>
                    </v-row>  
                </v-card>
            </v-col>
        </v-row>
        <v-row no-gutters>
            <v-col cols="4"> 
                    <v-row>
                        <v-col cols="12"> 
                            <DataGridView
                                ref="grid_left"
                                :max_height="this.windowHeight - 300"
                                :header="[
                                    {
                                        dataField: 'AC_CD',
                                        caption: this.$t('ac_cd'),
                                        allowEditing: false,
                                        width:100,
                                    }, 
                                    {
                                        dataField: 'AC_NM',
                                        caption: this.$t('ac_nm'),
                                        allowEditing: false,
                                        width:150,
                                    },
                                    {
                                        dataField: 'AC_LOCAL_NM',
                                        caption: this.$t('ac_lnm'),
                                        allowEditing: false,
                                        width:120,
                                    }

                                ]" 
                                sel_procedure="AC_SEL_60850190_SEARCH"
                                :filter_paras="[
                                   this.selectedCompany,
                                ]"
                                select_mode="MultipleHideBox"
                                :auto_load="false"
                                @is_process="isProcessing = $event"
                                @cellClickData="onCellClickGridLeft"
                            />
                        </v-col>
                    </v-row> 
             </v-col>
            <v-col cols="8" class="pl-5 pr-5" >
                <v-row>
                    <v-col cols="4" class="pl-5"> 
                        <BaseInput outlined :label="$t('')" v-model="txtInQtyAmt" disabled number/>
                    </v-col>  
                    <v-col cols="4" class="pl-2"> 
                        <BaseInput outlined :label="$t('')" v-model="txtLastAmt" disabled number/>
                    </v-col> 
                    <v-col cols="4" class="pl-15 pt-5"> 
                        <div class="error--text font-weight-bold">{{ $t('total_rows') }}: {{ total_rows }}</div>
                    </v-col>
                </v-row>  
                <v-row>
                    <v-col cols="12"> 
                        <DataGridView
                            ref="grid_right"
                            :max_height="this.windowHeight - 380"
                            :header="[
                                {
                                    dataField: 'ROW_NUM',
                                    caption: this.$t('no'),
                                    allowEditing: false
                                }, 
                                {
                                    dataField: 'AC_CD',
                                    caption: this.$t('ac_cd'),
                                    allowEditing: false,
                                    cellTemplate: 'popup',
                                },
                                {
                                    dataField: 'AC_NM',
                                    caption: this.$t('ac_nm'),
                                    allowEditing: false,
                                    cellTemplate: 'popup',
                                },
                                {
                                    dataField: 'ITEM_CODE',
                                    caption: this.$t('item_code'),
                                    allowEditing: false,
                                    cellTemplate: 'popup',
                                },
                                {
                                    dataField: 'ITEM_NAME',
                                    caption: this.$t('item_nm'),
                                    allowEditing: false,
                                    cellTemplate: 'popup',
                                },
                                {
                                    dataField: 'ITEM_UOM',
                                    caption: this.$t('uom'),
                                    allowEditing: false,
                                },
                                {
                                    dataField: 'WH_NAME',
                                    caption: this.$t('wh'),
                                    allowEditing: false,
                                    cellTemplate: 'popup',
                                },
                                {
                                    dataField: 'PL_NM',
                                    caption: this.$t('pl_nm'),
                                    allowEditing: false,
                                    cellTemplate: 'popup',
                                },
                                {
                                    dataField: 'INPUT_QTY',
                                    caption: this.$t('input_qty'),
                                    allowEditing: true,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'INPUT_FAMT',
                                    caption: this.$t('input_tramt'),
                                    allowEditing: true,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'IN_CCY',
                                    caption: this.$t('ccy'),
                                     lookup: { 
                                        dataSource: this.lstCCY, 
                                        displayExpr: 'CODE',
                                        valueExpr: 'CODE'
                                    },
                                },
                                {
                                    dataField: 'INPUT_AMT',
                                    caption: this.$t('input_amt'), 
                                    allowEditing: true,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'CUST_NM',
                                    caption: this.$t('cust_nm'),
                                    allowEditing: false,
                                    cellTemplate: 'popup',
                                },
                                {
                                    dataField: 'REMARK',
                                    caption: this.$t('remark'),
                                    allowEditing: true,
                                },
                            ]" 
                            sel_procedure="AC_SEL_6085190"
                            upd_procedure="AC_UPD_6085190"
                            :filter_paras="[
                                this.selectedCompany, 
                                this.lstBizPlace,
                                this.dt_month,
                                this.lstWareHouse,
                                this.key_gridleft,
                                this.txtPLPK,
                                this.txtItemCode,
                                this.txtItemName,
                                this.txtPageNum
                            ]"
                            :update_paras="[
                                'PK',                
                                'ROW_NUM',           
                                'TAC_ABACCTCODE_PK',
                                'AC_CD',         
                                'AC_NM',             
                                'TCO_ITEM_PK',       
                                'ITEM_CODE',         
                                'ITEM_NAME',         
                                'ITEM_UOM',          
                                'TIN_WAREHOUSE_PK',  
                                'WH_NAME',         
                                'TPR_LINE_PK',      
                                'LINE_NAME',         
                                'TAC_ABPL_PK',       
                                'PL_NM',             
                                'LAST_QTY',          
                                'LAST_FAMT',         
                                'LAST_AMT', 
                                'INPUT_QTY',         
                                'INPUT_FAMT',        
                                'IN_CCY',            
                                'INPUT_AMT',         
                                'OUTPUT_QTY',        
                                'OUTPUT_FAMT',       
                                'OUTPUT_AMT',        
                                'THIS_QTY',          
                                'THIS_FAMT',         
                                'THIS_AMT',   
                                'THIS_QTYBAL',       
                                'THIS_FAMTBAL',      
                                'THIS_AMTBAL',      
                                'STD_YM', 
                                'TCO_BUSPARTNER_PK', 
                                'CUST_NM',           
                                'REMARK',            
                                'STOCK_TR',          
                                'TCO_BUSPLACE_PK',   
                                'TCO_COMPANY_PK' 
                            ]"
                            select_mode="MultipleHideBox"
                            :auto_load="false"
                            @is_process="isProcessing = $event"
                            @openpopup="openDialog"
                            @setDataSource="onAfterLoad"
                        />
                    </v-col>
                </v-row> 
            </v-col>
        </v-row>  
        <alert-dialog ref="alertDialog" ></alert-dialog>    
        <!-- <warehouse-chose-dialog ref="refWarehouse" @callBackData="callBackWarehouse"></warehouse-chose-dialog> -->
        <warehouse-acc-dialog ref="refWarehouse" :companyPK="user.TCO_COMPANY_PK" :multiSelectMode="false" @callBackData="callBackWarehouse"></warehouse-acc-dialog>
        <confirm-dialog ref="refConfirmDialog"     @onConfirm="confirmMaster" ></confirm-dialog>
        <cost-center-dialog ref="refPLCenter" :companyPK="user.TCO_COMPANY_PK" @returnData="handleReturnedPL"></cost-center-dialog> 
        <account-dialog ref="accountDialog" @returnAccountInfo="handleReturnedAccount" />
        <item-acc-group-dialog ref="groupItemDialog" @returnGrpItemInfo="handleReturnedItem"></item-acc-group-dialog>
        <item-acc-group-dialog ref="groupItemDialog2" @returnGrpItemInfo="mappingItem"></item-acc-group-dialog>
        <cost-center-dialog ref="refPLCenter2" :companyPK="user.TCO_COMPANY_PK" @returnData="mappingPL"></cost-center-dialog> 
        <!-- <account-dialog ref="accountDialog2" @returnAccountInfo="mappingAccount" /> -->
        <partner-dialog  ref="partnerDialog" @callBackData="mappingPartner"></partner-dialog>
    </v-container>
</template>
<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>  
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
    import ConfirmDialog        from "@/components/dialog/ConfirmDialog";  
    import AlertDialog          from "@/components/dialog/AlertDialog";  
    import PlUnitDialog         from "@/components/dialog/PlUnitDialog";
    import WarehouseChoseDialog from '@/components/dialog/WarehouseChoseDialog';
    import WarehouseAccDialog   from '@/components/dialog/WarehouseAccDialog';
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
                CostCenterDialog: () => import("@/components/dialog/CostCenterDialog"),
                PlUnitDialog,
                ConfirmDialog,
                AlertDialog, 
                WarehouseChoseDialog,
                WarehouseAccDialog,
                AccountDialog: () => import("@/components/dialog/AccountDialog"),
                partnerDialog: () => import("@/components/dialog/PartnerDialog"),
                ItemAccGroupDialog: () => import("@/components/dialog/ItemAccGroupDialog"),
                GwImportExcelFile,
            },
        /*############### data ##########################*/
            data: () => 
            ({ 
                cbo_company         :[],
                selectedCompany     :"",
                bizPlaceList        :[],
                lstBizPlace         :"",
                dt_month            :"",
                txtExRate           :"",

                lstWareHouse        :"",
                wareHouseList       :[],
                
                txtAccountCode      : "",
                txtAccountName      : "",
                txtAccountPK 	    : "",

                txtPLCD             : "",
                txtPLNM             : "",
                txtPLPK             : "",

                txtOpenningAmt      : 0,
                txtBalanceAmt       : 0,

                txtItemCode         : "",
                txtItemName         : "",
                txtItem_PK          : "",

                txtPageNum          : "",
                selectedRow         : "", 
                txtBookCCY          : "",
                lstCCY              :[],
               
                actionProcess  : '',
                txtInQtyAmt : 0,
                txtLastAmt : 0,
                total_rows : 0,
                //click
                key_gridleft    :"",
                l_ac_cd         : "",
                l_ac_nm         : "",
                showImp: "false",

                
            }),
        /*############### created #######################*/
            created() 
            { 
                 this.getCompanyList();
                 this.selectedCompany = this.user.TCO_COMPANY_PK;
                 this.getListCode();
            },
        /*############### watch ######################*/
             watch:
            {
                 selectedCompany(val)
                 {
                     if(val)
                     {
                        this.getBizPlace();
                     }
                 }
            },
        /*############### computed ######################*/
            computed:
            { 
                
                 user() { return this.$store.getters["auth/user"] },
                 limitHeight() { return this.windowHeight - 150 }, 
                
            },
        /*############### mounted #######################*/
            mounted() 
            {   
                
            }, 
        /*############### methods #######################*/
            methods: 
            { 
                /******Biz Place******* */
                async getBizPlace(){
                    this.bizPlaceList = [];
                    const dso_bizplace_list = {
                                        type: 'list',
                                        selpro: 'SYS_SEL_BIZ_PLACE_V2',
                                        para: [this.selectedCompany, this.user.PK]
                                        }
                    this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
                    if(this.bizPlaceList.length > 0)
                    {
                        this.lstBizPlace = this.bizPlaceList[0].PK;
                    }
                    else{
                        this.lstBizPlace = [];
                    }
                },
                onCellClickGridLeft (e) 
                {  
                    this.showImp = "true";
                    this.key_gridleft = e.TAC_ABACCTCODE_PK;
                    this.l_ac_cd      = e.AC_CD;
                    this.l_ac_nm      = e.AC_NM;
                    this.$refs.grid_right.loadData();
                },
                /*************on Process Confirm*******************/
                async onClickButton(action) {

                    this.actionProcess = action;
                    this.actionDialog = true;
                    //console.log(this.active);
                    switch(action)
                    { 
                        case 'btnOnSearchR':
                            this.$refs.grid_right.loadData();
                        break;
                        case 'btnAddNewR':
                              if(this.key_gridleft =="" || this.key_gridleft == undefined ||this.key_gridleft == null)
                            {			
                                return this.showNotification(
                                    "warning",
                                    this.$t("you_must_select_one_account_code"),
                                    "",
                                    1000
                                );
                            }
                            this.$refs.grid_right.addRowStruct({
                                PK                  : "",
                                ROW_NUM             : this.$refs.grid_right.getDataSource().length + 1 ,
                                TAC_ABACCTCODE_PK   : this.key_gridleft,
                                AC_CD               : this.l_ac_cd,
                                AC_NM               : this.l_ac_nm,
                                TCO_ITEM_PK         : null,
                                ITEM_CODE           : "", 
                                ITEM_NAME           : "",
                                ITEM_UOM            : "",
                                TIN_WAREHOUSE_PK    : null,
                                WH_NAME             : "",
                                TPR_LINE_PK         : null,
                                LINE_NAME           : "",
                                TAC_ABPL_PK         : null,
                                PL_NM               : "",
                                LAST_QTY            : 0,
                                LAST_FAMT           : 0,
                                LAST_AMT            : 0, 

                                INPUT_QTY           : 0,
                                INPUT_FAMT          : 0,
                                IN_CCY              : this.txtBookCCY,
                                INPUT_AMT           : 0,
                                
                                OUTPUT_QTY          : 0,
                                OUTPUT_FAMT         : 0,
                                OUTPUT_AMT          : 0,
                                THIS_QTY            : 0,
                                THIS_FAMT           : 0,
                                THIS_AMT            : 0,

                                THIS_QTYBAL         : 0,
                                THIS_FAMTBAL        : 0,
                                THIS_AMTBAL         : 0,

                                STD_YM              : this.dt_month,
                                TCO_BUSPARTNER_PK   : null,
                                CUST_NM             : "",
                                REMARK              : "",
                                STOCK_TR            : "",
                                TCO_BUSPLACE_PK     : this.lstBizPlace,
                                TCO_COMPANY_PK      : this.selectedCompany
                            });    
                        break;
                        case 'btnSaveR':
                            this.$refs.grid_right.saveData();
                        break;
                        case 'btnDeleteR':
                            this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_to_delete"));
                        break;
                        
                    }
                },
                async confirmMaster() {
                    if (this.actionProcess === 'btnDeleteR') 
                    {
                        this.$refs.grid_right.deleteRows2();
                    }
                   
                },
                    /*#####  Function #######*/
                async getListCode() 
                {   
                    const dso_warehouse_list = { type: 'list', selpro: 'SYS_SEL_LIST_WH_ACC', para: [this.selectedCompany, this.user.PK ] }
                    this.wareHouseList = await this._dsoCall(dso_warehouse_list, 'select', false)
                    this.wareHouseList.unshift({CODE: "ALL", NAME: "Select ALL"});
                    this.lstWareHouse = 'ALL';

                    const commoncode = await this._getCommonCode2(
                        ["ACAB0110", "ACBG0040"],
                        this.selectedCompany
                    );
                    this.lstCCY = commoncode[0];
                    const result = commoncode[1];
                    result.forEach(e => {
                    if (e.DEF_YN == "Y") {
                        this.txtBookCCY = e.CODE;
                    }
    });

                },
                async getCompanyList() 
                {
                    const dso = {  type: "list", selpro: "SYS_SEL_LIST_COMPANY_BY_USER", para: [this.user.PK]  };
                    const result = await this._dsoCall(dso, "select", false);
                    if (result) {
                        this.cbo_company = result;
                    } else {
                        this.cbo_company = [];
                    }
                    this.getDataGridLeft();
                },
                async getDataGridLeft(){
                   await this.$refs.grid_left.loadData();
                },
                openDialog(row) {
                    if (row.column.dataField === "PL_NM") {
                        this.actionProcess = '';
                        this.$refs.refPLCenter2.dialogIsShow = true;
                        this.selectedRow = { ...row };
                    } 
                    // else if (row.column.dataField === "AC_CD" || row.column.dataField === "AC_NM") {
                    //     this.actionProcess = '';
                    //     this.$refs.accountDialog2.dialogIsShow = true;
                    //     this.selectedRow = { ...row };
                    // } 
                    else if (row.column.dataField === "WH_NAME") {
                        this.actionProcess = '';
                        this.$refs.refWarehouse.dialogIsShow = true;
                        this.selectedRow = { ...row };
                    } 
                    else if (row.column.dataField === "CUST_NM") {
                        this.actionProcess = '';
                        this.$refs.partnerDialog.dialogIsShow = true;
                        this.selectedRow = { ...row };
                    }
                    else if (row.column.dataField === "ITEM_CODE" || row.column.dataField === "ITEM_NAME") {
                        this.actionProcess = '';
                        this.$refs.groupItemDialog2.dialogIsShow = true;
                        this.selectedRow = { ...row };
                    }
                },
                mappingPL(item)
                {
                    this.$refs.grid_right.setCellSelected("PL_NM",  item.NAME); 
                    this.$refs.grid_right.setCellSelected("TAC_ABPL_PK",  item.PK); 
                }, 
                callBackWarehouse(item)
                {
                    // this.$refs.grid_right.setCellValue(
                    //     "WH_NAME",
                    //     item[0].WH_NAME,
                    //     this.selectedRow.data.PK
                    // );
                    this.$refs.grid_right.setCellSelected("WH_NAME",  item.WH_ID); 
                    this.$refs.grid_right.setCellSelected("TIN_WAREHOUSE_PK",  item.PK); 
                }, 
                mappingPartner(item)
                {
                     this.$refs.grid_right.setCellSelected("CUST_NM",  item.PARTNER_ID + " - " + item.PARTNER_NAME); 
                     this.$refs.grid_right.setCellSelected("TCO_BUSPARTNER_PK",  item.PK); 
                }, 
                mappingItem(item)
                {
                    this.$refs.grid_right.setCellSelected("ITEM_CODE",  item.ITEM_CODE); 
                    this.$refs.grid_right.setCellSelected("ITEM_NAME",  item.ITEM_NAME); 
                    this.$refs.grid_right.setCellSelected("ITEM_UOM",   item.UOM); 
                    this.$refs.grid_right.setCellSelected("TCO_ITEM_PK",  item.PK); 
                },
                async onAfterLoad() {
                    this.total_rows = this.$refs.grid_right.getDataSource().length;
                    this.total_rows =   "0 "+ this.$t("row(s)");
                    setTimeout(() => {
                        var dxg_item = this.$refs.grid_right.getDataSource(); 
                        var l_OpenningAmt = 0;
                        var l_In_Qty = 0;
                        var l_Last_Amt = 0;
                        this.txtOpenningAmt = this._formatNumber(l_OpenningAmt);
                        dxg_item.forEach(item => {
                            l_OpenningAmt = l_OpenningAmt + Number(item.LAST_AMT);// l_Last_Amt
                            l_In_Qty = l_In_Qty + Number(item.INPUT_QTY);
                        }); 
                        this.total_rows =   dxg_item.length + " "+ this.$t("row(s)");
                        this.txtOpenningAmt  = this._formatNumber(l_OpenningAmt);
                        this.txtInQtyAmt     = this._formatNumber(l_In_Qty);
                        this.txtLastAmt      = this._formatNumber(l_OpenningAmt);
                    }, 500);
                    this.getBalanceAmt();
                },
                async getBalanceAmt(){
                    var l_BalanceAmt = 0;
                    const dso = {
                            type: "process",
                            updpro: "AC_PRO_6085190_BAL",
                            para: [this.selectedCompany, this.dt_month, this.l_ac_cd, this.lstWareHouse]
                        };
                        const result = await this._dsoCall(dso, "process", false);
                        this.txtBalanceAmt = l_BalanceAmt + result[0].BALANCE_AMT;
                },
                onAfterImport() {
                   //this.$refs.grid_right.loadData();
                   this.onClickButton('btnOnSearchR');
                },
                 /*-------openPLDialog ---------------*/
                openPlCenterDialog() {
                    this.$refs.refPLCenter.dialogIsShow = true; 
                },
                /*-------mappingPL Common pl ---------------*/
                handleReturnedPL(item) {
                    // console.log(item);
                    this.txtPLCD = item.CODE;
                    this.txtPLNM= item.NAME;
                    this.txtPLPK = item.PK;
                },
                onClearPL() {
                    this.txtPLCD = '';
                    this.txtPLNM = '';
                    this.txtPLPK = ''; 
                },
                  /*---------------openAccountDialog--------------------- */
                openAccountDialog() {
                    this.$refs.accountDialog.dialogIsShow = true;
                },
                /*----------------mapping/Clear Account---------------------*/
                handleReturnedAccount(item) {
                    this.txtAccountCode = item.AC_CD;
                    this.txtAccountName = item.AC_CD + ' - ' + item.AC_NM;
                    this.txtAccountPK   = item.PK;
                    this.key_gridleft   =  this.txtAccountPK;
                },
                onClearACC() {
                    this.txtAccountCode = '';
                    this.txtAccountName = '';
                    this.txtAccountPK   = '';
                     this.key_gridleft  =  '';
                },
                /*---------------openItemDialog--------------------- */
                openGroupItemtDialog() {
                    this.$refs.groupItemDialog.dialogIsShow = true;
                },
                /*----------------mapping/Clear Item---------------------*/
                handleReturnedItem(item) {
                    this.txtItem_PK = item.PK;
                    this.txtItemName = item.ITEM_CODE + " - " + item.ITEM_NAME;
                    this.txtItemCode = item.ITEM_CODE;
                },
                onClearItem() {
                    this.txtItemCode = '';
                    this.txtItemName = '';
                    this.txtItem_PK = '';
                },
        } 
    };
/*==================================================================== END export default  ========================================================================================*/ 
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
 
