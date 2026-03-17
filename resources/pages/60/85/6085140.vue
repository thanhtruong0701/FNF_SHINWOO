<template>
    <v-container fluid class="pa-0">
        <v-row no-gutters>
            <v-col cols="12">
                <!-- Search Panel & Action Buttons -->
                <v-row align="center" justify="center">
                    <v-col cols="12">
                        <v-card outlined tile>
                            <v-container fluid class="pb-0">
                                <v-row dense>
                                    <v-col cols="12" class="pl-7 pt-3 pb-3">
                                        <div class="d-flex justify-end">
                                            <BaseButton icon_type="process" :btn_text="$t('item')"    @onclick="onClickButton('btnItemPopUp')"  :disabled="isProcessing"/>
                                            <BaseButton icon_type="search"  :btn_text="$t('search')"  @onclick="onClickButton('btnOnSearch')"   :disabled="isProcessing"/>
                                            <BaseButton icon_type="copy"    :btn_text="$t('copy')"    @onclick="onClickButton('btnCopy')"       :disabled="isProcessing"/>
                                            <BaseButton icon_type="add_new" :btn_text="$t('addnew')"  @onclick="onClickButton('btnAddNew')"     :disabled="isProcessing"/>
                                            <BaseButton icon_type="save"    :btn_text="$t('save')"    @onclick="onClickButton('btnSave')"       :disabled="isProcessing"/>
                                            <BaseButton icon_type="delete"  :btn_text="$t('delete')"  @onclick="onClickButton('btnDelete')"     :disabled="isProcessing"/>
                                            <BaseButton icon_type="excel"   :btn_text="$t('excel')"   @onclick="onClickButton('btnPrint')"      :disabled="isProcessing"/>
                                        </div>
                                    </v-col>
                                </v-row>
                                <v-row dense>
                                    <v-col cols="3" class="pl-2">
                                        <BaseSelect outlined :label="$t('company')" v-model="sel_Company" :lstData="companyList" item-text="TEXT" item-value="PK" />
                                    </v-col>
                                    <v-col cols="2" class="pl-2">
                                        <BaseSelect outlined :label="$t('biz_place')" v-model="sel_BizPlace" :lstData="bizPlaceList" item-value="PK" item-text="TEXT" />
                                    </v-col>
                                    <v-col cols="1">
                                        <BaseDatePicker outlined v-model="dt_month" :label="$t('month')" month default></BaseDatePicker>
                                    </v-col>
                                    <v-col cols="2" class="pl-2">
                                        <BaseSelect outlined :label="$t('trans_type')" v-model="sel_TransDate" :lstData="transDateList" item-value="CODE" item-text="NAME" />
                                    </v-col>
                                    <v-col cols="2" class="pl-2">
                                        <BaseSelect outlined :label="$t('data_input')" v-model="sel_DataInput" :lstData="dataInputList" item-value="CODE" item-text="NAME" :text_all="$t('all')"/>
                                    </v-col>
                                    <v-col cols="2" class="pl-2">
                                        <BaseSelect outlined :label="$t('wh')" v-model="sel_WareHouse" :lstData="wareHouseList" item-value="CODE" item-text="NAME" :text_all="$t('all')"/>
                                    </v-col>
                                </v-row>
                                <v-row dense>
                                    <v-col cols="3" class="pl-2" >
                                        <v-row dense>
                                            <v-col md="11" cols="12">
                                                <BaseInput outlined :label="$t('item')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtItemName" @dblClick="openGroupItemtDialog()">
                                                    <template v-slot:append>
                                                        <v-tooltip bottom>
                                                            <template v-slot:activator="{ on }">
                                                                <v-icon v-on="on" :color="currentTheme" @click="openGroupItemtDialog()">mdi-window-restore</v-icon>
                                                            </template>
                                                            <span>{{ $t('show_item') }}</span>
                                                        </v-tooltip>
                                                        <v-tooltip bottom>
                                                            <template v-slot:activator="{ on }">
                                                                <v-icon v-on="on" :color="currentTheme" @click="onClearItem()">mdi-eraser</v-icon>
                                                            </template>
                                                            <span>{{ $t('reset') }}</span>
                                                        </v-tooltip>
                                                    </template>
                                                </BaseInput>
                                            </v-col>
                                            <v-col md="1" class="pl-1">
                                                <v-tooltip bottom>
                                                    <template v-slot:activator="{ on }">
                                                        <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onFill('ITEM')" v-on="on">
                                                            <v-icon>mdi-content-duplicate</v-icon>
                                                        </v-btn>
                                                    </template>
                                                    <span>{{ $t("fill_item") }}</span>
                                                </v-tooltip>
                                            </v-col>
                                        </v-row>
                                    </v-col>
                                    <v-col cols="5" class="pl-2" >
                                        <v-row dense>
                                            <v-col md="3" cols="12">  
                                                <BaseSelect outlined :label="$t('acc_type_list')" v-model="sel_AccType" :lstData="acTypeList" item-value="CODE" item-text="NAME"/>
                                            </v-col>
                                            <v-col md="8" cols="12">
                                                <BaseInput ref="txtAccountCode" outlined :label="$t('account_name')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtAccountName" @dblClick="openAccountDialog()">
                                                    <template v-slot:append>
                                                        <v-tooltip bottom>
                                                            <template v-slot:activator="{ on }">
                                                                <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog()">mdi-window-restore</v-icon>
                                                            </template>
                                                            <span>{{ $t('show_account') }}</span>
                                                        </v-tooltip>
                                                        <v-tooltip bottom>
                                                            <template v-slot:activator="{ on }">
                                                                <v-icon v-on="on" :color="currentTheme" @click="onClearACC()">mdi-eraser</v-icon>
                                                            </template>
                                                            <span>{{ $t('reset') }}</span>
                                                        </v-tooltip>
                                                    </template>
                                                </BaseInput>
                                            </v-col>
                                            <v-col md="1" class="pl-1">
                                                <v-tooltip bottom>
                                                    <template v-slot:activator="{ on }">
                                                        <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onFill('ACC')" v-on="on">
                                                            <v-icon>mdi-content-duplicate</v-icon>
                                                        </v-btn>
                                                    </template>
                                                    <span>{{ $t("fill_acc") }}</span>
                                                </v-tooltip>
                                            </v-col>
                                        </v-row>
                                    </v-col>
                                    <v-col cols="4" class="pl-2">
                                        <v-row dense>
                                            <v-col md="3" cols="12">
                                                <BaseSelect outlined :label="$t('pl_type_list')" v-model="sel_PLType" :lstData="plTypeList" item-value="CODE" item-text="NAME"/>
                                            </v-col>
                                            <v-col md="8" cols="12">
                                                <BaseInput outlined :label="$t('pl_unit')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtPL_NM" @dblClick="openPLDialog()">
                                                    <template v-slot:append>
                                                        <v-tooltip bottom>
                                                            <template v-slot:activator="{ on }">
                                                                <v-icon v-on="on" :color="currentTheme" @click="openPLDialog()">mdi-window-restore</v-icon>
                                                            </template>
                                                            <span>{{ $t('show_plunit') }}</span>
                                                        </v-tooltip>
                                                        <v-tooltip bottom>
                                                            <template v-slot:activator="{ on }">
                                                                <v-icon v-on="on" :color="currentTheme" @click="onClearPL()">mdi-eraser</v-icon>
                                                            </template>
                                                        </v-tooltip>
                                                    </template>
                                                </BaseInput>
                                            </v-col>
                                            <v-col md="1" class="pl-1">
                                                <v-tooltip bottom>
                                                    <template v-slot:activator="{ on }">
                                                        <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onFill('PL')" v-on="on">
                                                            <v-icon>mdi-content-duplicate</v-icon>
                                                        </v-btn>
                                                    </template>
                                                    <span>{{ $t("fill_pl") }}</span>
                                                </v-tooltip>
                                            </v-col>
                                        </v-row>
                                    </v-col>
                                </v-row>
                            </v-container>
                        </v-card>
                    </v-col>
                </v-row>
                <!-- Data Table -->
                <v-row align="center" justify="center">
                    <v-col cols="12" class="py-0">
                        <v-card outlined tile v-resize="onResize">
                            <BaseGridView ref="gridData" 
                              :max_height="this.windowHeight - 320"
                              :header="headerGrid" 
                              sel_procedure="AC_SEL_6085140_GRID" 
                              upd_procedure="AC_UPD_6085140_GRID" 
                              :filter_paras="[
                                this.sel_Company, 
                                this.sel_BizPlace,
                                this.dt_month,
                                this.sel_TransDate,
                                this.sel_DataInput,
                                this.txtItem_PK,
                                this.txtItemCode,
                                this.txtItemName,
                                this.sel_WareHouse
                              ]" 
                              :update_paras="[
                                'PK',
                                'STOCKTR_NO',
                                'TR_DATE',
                                'VOUCHER_TYPE',
                                'TAC_HGTRH_PK',
                                'TCO_ITEM_PK',
                                'ITEM_CODE',
                                'ITEM_NAME',
                                'ITEM_UOM',
                                'QTY',
                                'UPRICE',
                                'TR_AMT',
                                'BK_AMT',
                                'TAC_ABACCTCODE_PK',
                                'AC_CD',
                                'AC_NM',
                                'EXPENSE_ACCTCODE_PK',
                                'REF_AC_CD',
                                'REF_AC_NM',
                                'DESCRIPTION',
                                'REMARK',
                                'TIN_WAREHOUSE_PK',
                                'WH_NAME',
                                'TAC_ABPL_PK',
                                'PL_CD',
                                'PL_NM',
                                'TAC_ABPL_REF_PK',
                                'REF_PL_CD',
                                'REF_PL_NM',
                                'TPR_LINE_PK',
                                'TCO_BUSPARTNER_PK',
                                'TRANS',
                                'TRIN_TYPE',
                                'TROUT_TYPE',
                                'TR_STATUS',
                                'STD_YM',
                                'TCO_COMPANY_PK',
                                'TCO_BUSPLACE_PK',
                                'TR_TABLE_NM',
                                'TR_TABLE_PK',
                              ]" 
                          :selectionmode="'multiplecellsextended'" @is_process="isProcessing = $event" @onRowPrepared="onRowPrepared"
                          @onSelectionChanged="onSelectionChanged" @cellDblClick="onRowDblClick" @row-updated="cellChanged" @setDataSource="afterSearch"/>
                        </v-card>
                    </v-col>
                </v-row>
            </v-col>
        </v-row>
        <account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount" ></account-dialog>
        <pl-unit-dialog ref="plUnitDialog" @returnPlUnitInfo="mappingPlUnit"></pl-unit-dialog>
        <warehouse-acc-dialog ref="warehouseDialog" :companyPK="sel_Company" :multiSelectMode="false" @callBackData="onGetDataWH"></warehouse-acc-dialog>
        <item-acc-group-dialog ref="groupItemDialog" :multiSelectMode="multiSelectMode" :hideSelect="false" @returnGrpItemInfo="mappingItem"></item-acc-group-dialog>
    </v-container>
    </template>
    
    <script>
    import moment from "moment";
    import ConfirmDialog from "@/components/dialog/ConfirmDialog";
    import WarehouseAccDialog from '@/components/dialog/WarehouseAccDialog';
    export default {
        layout: 'default',
        middleware: 'user',
    
        components: {
            ConfirmDialog,
            PlUnitDialog: () => import("@/components/dialog/PlUnitDialog"),
            accountDialog: () => import("@/components/dialog/AccountDialog"),
            ItemAccGroupDialog: () => import("@/components/dialog/ItemAccGroupDialog"),
            WarehouseAccDialog,
            DailySlDialog: () => import("@/components/dialog/DailySlDialog")
        },
    
        data: () => ({
            sel_Company             : '',
            companyList             : [],
            sel_BizPlace            : '',
            bizPlaceList            : [],
            dt_month                : '',
            trans_date                : '',

            TAC_ABPL_PK             : '',
            txtPL_NM                : '',
            txtPL_CD                : '',
            TAC_ABPL_PK_REF         : '',
            txtPL_NM_Ref            : '',
            txtPL_CD_Ref            : '',
            
            txtAccountCode          : '',
            txtAccountName          : '',
            TAC_ABACCTCODE_PK       : '',
            txtAccountCode_Ref      : '',
            txtAccountName_Ref      : '',
            TAC_ABACCTCODE_PK_REF   : '',
            sel_PLType              : '',
            sel_AccType             : '',
            
            txtItemCode             : "",
            txtItemName             : "",
            txtItem_PK              : "",
            txtItemUom              : "",

            sel_TransDate           : '',
            sel_DataInput           : '',
            sel_WareHouse           : '',
            wareHouseList           : [],
            selectedRowKeys         : [],
            txtBookCCY              : '', 
            l_point                 : 0,
            headerGrid              : [],
            accountItem             : {},
            actionProcess           : '',
            actionDialog            : '',
            actionPopup             : '',
            multiSelectMode         : false,
            itemClickData           :[],
        }),
    
        created() {
            this.sel_Company = this.user.TCO_COMPANY_PK;
            this.getListCodes();
        },
    
        computed: {
            user() {
                return this.$store.getters["auth/user"]
            },
            limitHeight() {
                return this.windowHeight - 260
            },
            plTypeList() {
                return [
                    { CODE: "PL", NAME: this.$t("pl") },
                    { CODE: "PL_REF", NAME: this.$t("pl_ref") }
                ];
            }, 
            transDateList() {
                return [
                    { CODE: "I13", NAME: this.$t("adjust_in") },
                    { CODE: "O13", NAME: this.$t("adjust_out") },
                ];
            },
            dataInputList() {
                return [
                    { CODE: "01", NAME: this.$t("from_logistics") },
                    { CODE: "02", NAME: this.$t("by_hand") },
                    { CODE: "03", NAME: this.$t("not_in_begin_input") }
                ];
            },
            acTypeList() {
                return [
                    { CODE: "ACC", NAME: this.$t("account") },
                    { CODE: "ACC_REF", NAME: this.$t("account_ref") }
                ];
            },
        },
        watch: { 
            dt_month(val) { 
                //this.from_date = val + "01";
                this.trans_date = val + this._maxDateOfMonth(val);
            },
            sel_GroupBy(){
                this.createHeader();
            },
        },
        methods: {
            async getListCodes() {
                const seft = this;
                const dso_company_list = {
                    type: 'list',
                    selpro: 'SYS_SEL_LIST_COMPANY',
                    para: [this.user.PK]
                }
                this.companyList = await this._dsoCall(dso_company_list, 'select', false)
                this.voucherTypeList = await this._getCommonCode('ACBG0130', this.user.TCO_COMPANY_PK);
                const commoncode = await this._getCommonCode2(
                    ["ACAB0110"],
                    this.sel_Company
                );
                const l_bookCcyList = commoncode[0];
                l_bookCcyList.forEach(e => { 
                if (e.DEF_YN == "Y") {
                    seft.txtBookCCY = e.CODE;
                    seft.l_point    = e.VAL3;
                }
                });
                const dso_warehouse_list = {
                    type: 'list',
                    selpro: 'SYS_SEL_LIST_WH_ACC',
                    para: [this.sel_Company, this.user.PK]
                }
                this.wareHouseList = await this._dsoCall(dso_warehouse_list, 'select', false)
                this.getBizPlace();
                await this.createHeader();
            },
            /*************on Process Confirm*******************/
            onClickButton(action) {
                this.actionProcess = action; 
                this.actionDialog = true;
                //console.log(this.active);
                switch (action) {
                    case 'btnItemPopUp':
                            this.actionPopup = 'PROCESS_ITEM';
                            this.multiSelectMode = true;
                            this.$refs.groupItemDialog.dialogIsShow = true;
                        break;
                    case 'btnOnSearch':
                        this.$refs.gridData.loadData();
                        break;
                    case 'btnAddNew':
                        this.$refs.gridData.onAdd({
                            PK: "",
                            STOCKTR_NO: this.dt_month,
                            TR_DATE: this.trans_date,
                            VOUCHER_TYPE: "",
                            TAC_HGTRH_PK: "",
                            TCO_ITEM_PK: "",
                            ITEM_CODE: "",
                            ITEM_NAME: "",
                            ITEM_UOM: "",
                            QTY: 0,
                            UPRICE: 0,
                            TR_AMT: 0,
                            BK_AMT: 0,
                            TAC_ABACCTCODE_PK: "",
                            AC_CD: "",//this.$refs.gridData.getData().length > 0 ? this.$refs.gridData.getData()[0].AC_CD : "",
                            AC_NM: "",
                            EXPENSE_ACCTCODE_PK: "",
                            REF_AC_CD: "",
                            REF_AC_NM: "",
                            DESCRIPTION: "",
                            REMARK: "",
                            TIN_WAREHOUSE_PK: "",
                            WH_NAME: "",
                            TAC_ABPL_PK: "",
                            PL_CD: "",
                            PL_NM: "",
                            TAC_ABPL_REF_PK: "",
                            REF_PL_CD: "",
                            REF_PL_NM: "",
                            TPR_LINE_PK: "",
                            TCO_BUSPARTNER_PK: "",
                            TRANS: this.sel_TransDate, 
                            TRIN_TYPE: this.sel_TransDate.substr(0, 1) == "I" ? "13" : "",
                            TROUT_TYPE: this.sel_TransDate.substr(0, 1) == "O" ? "13" : "",
                            TR_STATUS: "2",
                            STD_YM: this.dt_month,
                            TCO_COMPANY_PK: this.sel_Company,
                            TCO_BUSPLACE_PK: this.sel_BizPlace,
                            TR_TABLE_NM: "",
                            TR_TABLE_PK: "",
                        });
                        break;
                    case 'btnSave':
                        //console.log(this.$refs.gridData.getData());
                        this.$refs.gridData.saveData();
                        break;
                    case 'btnDelete':
                        this.$refs.gridData.deleteRows();
                    break;
                    case 'btnPrint' :
                        this.onReport();
                    break;
                }
            },
            // ----------------- ACCOUNT -----------------------------
            openAccountDialog() {
                this.actionPopup = '';
                this.$refs.accountDialog.dialogIsShow = true;
            },
            mappingAccount(item) {
                if(this.actionPopup == "GRID_ACC"){
                    this.$refs.gridData.onSet("TAC_ABACCTCODE_PK", item.PK, true, this.itemClickData);
                    this.$refs.gridData.onSet("AC_CD", item.AC_CD, true, this.itemClickData);
                    this.$refs.gridData.onSet("AC_NM", item.AC_NM, true, this.itemClickData);
                }
                else if(this.actionPopup == "GRID_REF_ACC"){ 
                    this.$refs.gridData.onSet("EXPENSE_ACCTCODE_PK", item.PK, true, this.itemClickData);
                    this.$refs.gridData.onSet("REF_AC_CD", item.AC_CD, true, this.itemClickData);
                    this.$refs.gridData.onSet("REF_AC_NM", item.AC_NM, true, this.itemClickData);
                }
                else{
                    this.txtAccountCode = item.AC_CD;
                    this.txtAccountName = item.AC_CD + ' - ' + item.AC_NM;
                    this.TAC_ABACCTCODE_PK = item.PK;
                }
            },
            onClearACC() {
                this.txtAccountCode = "";
                this.txtAccountName = "";
                this.TAC_ABACCTCODE_PK = "";
            },
            // ----------------- PL -----------------------------
            openPLDialog() {
                this.actionPopup = '';
                this.$refs.plUnitDialog.dialogIsShow = true;
            },
            mappingPlUnit(item) {
                if(this.actionPopup == "GRID_PL_CD"){
                    this.$refs.gridData.onSet("TAC_ABPL_PK", item.PK, true, this.itemClickData);
                    this.$refs.gridData.onSet("PL_CD", item.PL_CD, true, this.itemClickData);
                    this.$refs.gridData.onSet("PL_NM", item.PL_NM, true, this.itemClickData);
                }
                else{
                    this.TAC_ABPL_PK = item.PK;
                    this.txtPL_NM = item.PL_CD_NM;
                    this.txtPL_CD = item.PL_CD;
                }
            },
            onClearPL() {
                this.TAC_ABPL_PK = "";
                this.txtPL_NM    = "";
                this.txtPL_CD    = "";
            },
             /*---------------openItemDialog--------------------- */
            openGroupItemtDialog() {
                this.actionPopup = '';
                this.multiSelectMode = false;
                this.$refs.groupItemDialog.dialogIsShow = true;
            },
            /*----------------mapping/Clear Item---------------------*/
            mappingItem(item) {
                if(this.actionPopup == "PROCESS_ITEM"){
                    for(let i = 0; i < item.length; i++){
                        this.$refs.gridData.onAdd({
                            PK: "",
                            STOCKTR_NO: this.dt_month,
                            TR_DATE: this.trans_date,
                            VOUCHER_TYPE: "",
                            TAC_HGTRH_PK: "",
                            TCO_ITEM_PK: item[i].PK,
                            ITEM_CODE: item[i].ITEM_CODE,
                            ITEM_NAME: item[i].ITEM_NAME,
                            ITEM_UOM : item[i].UOM,
                            QTY: 0,
                            UPRICE: 0,
                            TR_AMT: 0,
                            BK_AMT: 0,
                            TAC_ABACCTCODE_PK: "",
                            AC_CD: "",
                            AC_NM: "",
                            EXPENSE_ACCTCODE_PK: "",
                            REF_AC_CD: "",
                            REF_AC_NM: "",
                            DESCRIPTION: "",
                            REMARK: "",
                            TIN_WAREHOUSE_PK: "",
                            WH_NAME: "",
                            TAC_ABPL_PK: "",
                            PL_CD: "",
                            PL_NM: "",
                            TAC_ABPL_REF_PK: "",
                            REF_PL_CD: "",
                            REF_PL_NM: "",
                            TPR_LINE_PK: "",
                            TCO_BUSPARTNER_PK: "",
                            TRANS: this.sel_TransDate, 
                            TRIN_TYPE:  this.sel_TransDate.substr(0, 1) == "I" ? "13" : "",
                            TROUT_TYPE: this.sel_TransDate.substr(0, 1) == "O" ? "13" : "",
                            TR_STATUS: "2",
                            STD_YM: this.dt_month,
                            TCO_COMPANY_PK: this.sel_Company,
                            TCO_BUSPLACE_PK: this.sel_BizPlace,
                            TR_TABLE_NM: "",
                            TR_TABLE_PK: "",
                        });
                    }  
                }
                else if(this.actionPopup == "GRID_ITEM"){
                    this.$refs.gridData.onSet("TCO_ITEM_PK", item.PK, true, this.itemClickData);
                    this.$refs.gridData.onSet("ITEM_CODE", item.ITEM_CODE, true, this.itemClickData);
                    this.$refs.gridData.onSet("ITEM_NAME", item.ITEM_NAME, true, this.itemClickData);
                    this.$refs.gridData.onSet("ITEM_UOM", item.UOM, true, this.itemClickData);
                }
                else{
                    this.txtItem_PK  = item.PK;
                    this.txtItemName = item.ITEM_CODE + " - " + item.ITEM_NAME;
                    this.txtItemCode = item.ITEM_CODE;
                    this.txtItemUom  = item.UOM;
                }
            },
            onClearItem() {
                this.txtItemCode = '';
                this.txtItemName = '';
                this.txtItem_PK = '';
                this.txtItemUom = '';
            },
            
            onSelectionChanged({data}) {
                this.selectedRowKeys = data;
            },
            async afterSearch(){

            },
            async cellChanged(args, rowData) { 
                let data = {
                    ...rowData
                };
                let col = args.datafield; //header data
                let row = args.rowindex; //data
                
                if (col == "QTY" || col == "UPRICE") {
                    let l_bk_amt = Number(data.QTY * data.UPRICE); 
                    let l_tr_amt = l_bk_amt;
                    this.$refs.gridData.onSet("TR_AMT", l_tr_amt , true, row);
                    this.$refs.gridData.onSet("BK_AMT", l_bk_amt , true, row);
                }
                else if (col == "BK_AMT") {
                    let l_bk_amt = Number(data.BK_AMT); 
                    let l_tr_amt = l_bk_amt;
                    this.$refs.gridData.onSet("TR_AMT", l_tr_amt , true, row);
                    this.$refs.gridData.onSet("BK_AMT", l_bk_amt , true, row);
                }
            },
            onFill(obj){
                switch (obj) {
                    case 'ITEM':
                        this.$refs.gridData.onSet("TCO_ITEM_PK", this.txtItem_PK, true);
                        this.$refs.gridData.onSet("ITEM_CODE", this.txtItemCode, true);
                        this.$refs.gridData.onSet("ITEM_NAME", this.txtItemName, true);
                        this.$refs.gridData.onSet("ITEM_UOM", this.txtItemUom, true);
                    break;
                    case 'ACC':
                        if(this.sel_AccType == "ACC")
                        {
                            this.$refs.gridData.onSet("TAC_ABACCTCODE_PK", this.TAC_ABACCTCODE_PK, true);
                            this.$refs.gridData.onSet("AC_CD", this.txtAccountCode, true);
                            this.$refs.gridData.onSet("AC_NM", this.txtAccountName, true);
                        }
                        else{
                            this.$refs.gridData.onSet("EXPENSE_ACCTCODE_PK", this.TAC_ABACCTCODE_PK, true);
                            this.$refs.gridData.onSet("REF_AC_CD", this.txtAccountCode, true);
                            this.$refs.gridData.onSet("REF_AC_NM", this.txtAccountName, true);
                        }
                    break;
                    case 'PL':
                        if(this.sel_PLType == "PL")
                        {
                            this.$refs.gridData.onSet("TAC_ABPL_PK", this.TAC_ABPL_PK, true);
                            this.$refs.gridData.onSet("PL_CD", this.txtPL_CD, true);
                            this.$refs.gridData.onSet("PL_NM", this.txtPL_NM, true);
                        }
                        else{
                            this.$refs.gridData.onSet("TAC_ABPL_REF_PK", this.TAC_ABPL_PK_REF, true);
                            this.$refs.gridData.onSet("REF_PL_CD", this.txtPL_CD_Ref, true);
                            this.$refs.gridData.onSet("REF_PL_NM", this.txtPL_NM_Ref, true);
                        }
                    break;
                }
            },
            async onRowDblClick(row) {
                console.log(row);
                this.itemClickData = row.rowindex; //data;
                console.log(this.itemClickData);
                if(row.column.datafield == "ITEM_CODE" || row.column.datafield == "ITEM_NAME" || row.column.datafield == "ITEM_UOM"){
                    this.actionPopup = 'GRID_ITEM';
                    this.multiSelectMode = false;
                    this.$refs.groupItemDialog.dialogIsShow = true;
                }
                else if(row.column.datafield == "AC_CD" || row.column.datafield == "AC_NM"){
                    this.actionPopup = 'GRID_ACC';
                    this.$refs.accountDialog.dialogIsShow = true;
                }
                else if(row.column.datafield == "REF_AC_CD" || row.column.datafield == "REF_AC_NM"){
                    this.actionPopup = 'GRID_REF_ACC';
                    this.$refs.accountDialog.dialogIsShow = true;
                }
                else if(row.column.datafield == "PL_CD" || row.column.datafield == "PL_NM"){
                    this.actionPopup = 'GRID_PL_CD';
                    this.$refs.plUnitDialog.dialogIsShow = true;
                }
                else if(row.column.datafield == "WH_NAME"){
                    this.$refs.warehouseDialog.dialogIsShow = true;

                }
            },
            onGetDataWH(item) {
                //console.log(item);
                this.$refs.gridData.onSet("WH_NAME", item.WH_NAME, true, this.itemClickData);
                this.$refs.gridData.onSet("TIN_WAREHOUSE_PK", item.PK, true, this.itemClickData);
            },
            onRowPrepared(e) {},
            async getBizPlace() {
              this.bizPlaceList = [];
              const dso_bizplace_list = {
                  type: 'list',
                  selpro: 'SYS_SEL_BIZ_PLACE_v2',
                  para: [this.user.TCO_COMPANY_PK, this.user.PK]
              }
              this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false, 'acntStyle')
              if (this.bizPlaceList.length > 0) {
                  this.sel_BizPlace = this.bizPlaceList[0].PK;
              }
          },
          /* REPORT EXCEL*/
          async onReport() 
            {
                let p_param = [ this.sel_Company, 
                                this.sel_BizPlace,
                                this.dt_month,
                                this.sel_TransDate,
                                this.sel_DataInput,
                                this.txtItem_PK,
                                this.txtItemCode,
                                this.txtItemName,
                                this.sel_WareHouse  
                            ];
                let report_path = "";
                let report_name = "";
                let excel = [];
                var BizPlace_info   = this.bizPlaceList.find(x => x.PK == this.sel_BizPlace); 
                let l_company = BizPlace_info.TEXT;
                let l_address = BizPlace_info.ADDR_NM1;
                let l_month =  moment(this.dt_month).format("MM/YYYY");
                
                 report_path = "report/60/85/rpt_60850140_Ajust_Inventory.xlsx";
                 report_name = "rpt_60850140_Ajust_Inventory" +"_"+this.user.USER_ID+".xlsx"; 
    
                    excel = [
                        //sheet1
                        {
                        sheet: 1,
                       insertRange: [
                           { range: "A1:V4", data: { COMPANY : l_company, ADDRESS : l_address, DATE: l_month}},//header
                        ],
                        insertRows: [
                            {
                              startRow: 8,
                              proc: "AC_SEL_6085140_GRID",
                              params: [...p_param],
                              subStyle: { font: { bold: true, size: 10, name: 'Times New Roman' }, 
                                      fill: {
                                          type: 'pattern',
                                          pattern:'solid',
                                          fgColor : {},
                                          bgColor : {}
                                        } },
                            },
                        ],
                        },
                    ];
    
                    if (!report_path) {
                        this.showNotification(
                        "danger",
                        this.$t("please_select_report"),
                        "",
                        4000
                    );
                    return;
                }
               const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
                if(res && res.size > 0){
                    this._ExcelSaveAs(res, report_name); 
                } else {
                    this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
                }
                this.isProcessing = false;
            },

            async createHeader() {
                const self = this;
                this.headerGrid = [
                    {
                        caption: this.$t("item"),
                        columns: [
                            {
                                dataField: "TCO_ITEM_PK",
                                caption: this.$t("tco_item_pk"),
                                visible: false,
                                allowEditing: false,
                            },
                            {
                                dataField: "ITEM_CODE",
                                caption: this.$t("code"),
                                width: "100",
                                allowEditing: false,
                            },
                            {
                                dataField: "ITEM_NAME",
                                caption: this.$t("name"),
                                dataType: 'number',
                                formatFloat: self.l_point,
                                width: "200",
                                allowEditing: false,
                            }
                        ]
                    },
                    {
                        dataField: "ITEM_UOM",
                        caption: this.$t("unit"),
                        width: "100"
                    },
                    {
                        dataField: "QTY",
                        caption: this.$t("qty"),
                        dataType: 'number',
                        formatFloat: self.l_point,
                        width: "150",
                        allowEditing: true,
                    },
                    {
                        dataField: "UPRICE",
                        caption: this.$t("uprice"),
                        dataType: 'number',
                        formatFloat: self.l_point,
                        width: "150",
                        allowEditing: true,
                    },
                    {
                        dataField: "BK_AMT",
                        caption: this.$t("book_amt"),
                        dataType: 'number',
                        formatFloat: self.l_point,
                        width: "150",
                        allowEditing: true,
                    },
                    {
                        caption: this.$t("account"),
                        columns: [
                            {
                                dataField: "TAC_ABACCTCODE_PK",
                                caption: this.$t("tac_acctcode_pk"),
                                visible: false,
                                allowEditing: false,
                            },
                            {
                                dataField: "AC_CD",
                                caption: this.$t("code"),
                                width: "100",
                                allowEditing: false,
                            },
                            {
                                dataField: "AC_NM",
                                caption: this.$t("name"),
                                width: "200",
                                allowEditing: false,
                            }
                        ]
                    },
                    {
                        caption: this.$t("ref_account"),
                        columns: [
                            {
                                dataField: "EXPENSE_ACCTCODE_PK",
                                caption: this.$t("expense_acctcode_pk"),
                                visible: false,
                                allowEditing: false,
                            },
                            {
                                dataField: "REF_AC_CD",
                                caption: this.$t("code"),
                                width: "100",
                                allowEditing: false,
                            },
                            {
                                dataField: "REF_AC_NM",
                                caption: this.$t("name"),
                                width: "200",
                                allowEditing: false,
                            }
                        ]
                    }, 
                    {
                        dataField: "TIN_WAREHOUSE_PK",
                        caption: this.$t("tin_warehouse_pk"),
                        visible: false,
                        allowEditing: false,
                    },
                    {
                        dataField: "WH_NAME",
                        caption: this.$t("wh"),
                        width: "100",
                        allowEditing: false,
                    },
                    {
                        caption: this.$t("pl"),
                        columns: [
                            {
                                dataField: "TAC_ABPL_PK",
                                caption: this.$t("tac_abpl_pk"),
                                visible: false,
                                allowEditing: false,
                            },
                            {
                                dataField: "PL_CD",
                                caption: this.$t("code"),
                                width: "100",
                                allowEditing: false,
                            },
                            {
                                dataField: "PL_NM",
                                caption: this.$t("name"),
                                width: "200",
                                allowEditing: false,
                            }
                        ]
                    },
                    {
                        caption: this.$t("ref_pl"),
                        columns: [
                            {
                                dataField: "TAC_ABPL_REF_PK",
                                caption: this.$t("tac_abpl_ref_pk"),
                                visible: false,
                                allowEditing: false,
                            },
                            {
                                dataField: "REF_PL_CD",
                                caption: this.$t("code"),
                                width: "100",
                                allowEditing: false,
                            },
                            {
                                dataField: "REF_PL_NM",
                                caption: this.$t("name"),
                                width: "200",
                                allowEditing: false,
                            }
                        ]
                    },
                ];
            },
        }
    }
    </script>
    