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
                        <v-col cols="4" class="pl-2">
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
                        <v-col cols="1" class="pl-2"> 
                            <div class="d-flex justify-end">
                                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnOnSearch')" :disabled="isProcessing" />
                                <!-- <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="onClickButton('btnOnPrint')" /> -->
                            </div>
                        </v-col>  
                    </v-row>  
                    <v-row>
                        <v-col cols="1" class="pl-5"> 
                            <BaseDatePicker outlined :label="$t('period')" month v-model="dt_month" default></BaseDatePicker>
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
                       <v-col cols="4" class="pl-2">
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
                    </v-row> 
                </v-card>
            </v-col>
        </v-row>
        <v-row no-gutters>
            <v-col cols="12" class="pl-5 pr-5" >
                <v-row>
                    <v-col cols="12"> 
                        <DataGridView
                              ref="grdData"
                              :header="[
                                {
                                  dataField: 'NULL',
                                  caption: this.$t(''),
                                  allowEditing: true
                                },
                                {
                                  dataField: 'AC_CD',
                                  caption: this.$t('ac_cd'),
                                  allowEditing: true,
                                  groupIndex:0,
                                  groupAll:true,
                                },
                                {
                                  dataField: 'AC_NM',
                                  caption: this.$t('ac_nm'),
                                  allowEditing: true
                                },
                                {
                                  dataField: 'ITEM_CODE',
                                  caption: this.$t('item_code'),
                                  allowEditing: true
                                },
                                {
                                  dataField: 'ITEM_NAME',
                                  caption: this.$t('item_name'),
                                  allowEditing: true
                                },
                                {
                                  dataField: 'UOM',
                                  caption: this.$t('uom'),
                                  allowEditing: false
                                },
                                {
                                  dataField: 'WH_NAME',
                                  caption: this.$t('wh'),
                                  allowEditing: true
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
                                    dataField: 'LAST_QTY',
                                    caption: this.$t('begin_qty'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType:'sum',
                                    summaryTop:true
                                },
                                {
                                    dataField: 'LAST_AMT',
                                    caption: this.$t('begin_amt'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType:'sum'
                                },
                                {
                                    dataField: 'INPUT_QTY',
                                    caption: this.$t('in_qty'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType:'sum'
                                },
                                {
                                    dataField: 'INPUT_AMT',
                                    caption: this.$t('in_amt'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType:'sum'
                                },
                                {
                                    dataField: 'OUTPUT_QTY',
                                    caption: this.$t('out_qty'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType:'sum'
                                },
                                {
                                    dataField: 'OUTPUT_AMT',
                                    caption: this.$t('out_amt'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType:'sum'
                                },
                                {
                                    dataField: 'THIS_QTYBAL',
                                    caption: this.$t('end_qty'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType:'sum'
                                },
                                {
                                    dataField: 'THIS_AMTBAL',
                                    caption: this.$t('end_amt'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType:'sum'
                                }
                              ]"
                              select_mode="Single"
                              :auto_load="true"
                              :gridexpandAll="true"
                              :max_height="this.windowHeight - 250"
                              sel_procedure="AC_SEL_6090140"
                              upd_procedure=""
                              :filter_paras="[
                                this.selectedCompany,
                                this.dt_month,
                                this.txtAccountPK,
                                this.txtItem_PK,
                                this.txtPLPK,
                                this.lstWareHouse,
                                this.lstBizPlace,
                              ]"
                              :update_paras="[
                              ]"
                            />
                    </v-col>
                </v-row> 
            </v-col>
        </v-row>  
        <alert-dialog ref="alertDialog" ></alert-dialog>    
        <cost-center-dialog ref="refPLCenter" :companyPK="user.TCO_COMPANY_PK" @returnData="handleReturnedPL"></cost-center-dialog> 
        <account-dialog ref="accountDialog" @returnAccountInfo="handleReturnedAccount" />
        <item-acc-group-dialog ref="groupItemDialog" @returnGrpItemInfo="handleReturnedItem"></item-acc-group-dialog>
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
            },
        /*############### data ##########################*/
            data: () => 
            ({ 
                cbo_company         :[],
                selectedCompany     :"",
                bizPlaceList        :[],
                lstBizPlace         :"",
                dt_month            :"",

                lstWareHouse        :"",
                wareHouseList       :[],
                
                txtAccountCode      : "",
                txtAccountName      : "",
                txtAccountPK 	    : "",

                txtPLCD             : "",
                txtPLNM             : "",
                txtPLPK             : "",

                txtItemCode         : "",
                txtItemName         : "",
                txtItem_PK          : "",

                txtPageNum          : "",
                selectedRow         : "", 
               
                lstCCY              :[],
               
                actionProcess  : '',

                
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
                /*************on Process Confirm*******************/
                async onClickButton(action) {

                    this.actionProcess = action;
                    this.actionDialog = true;
                    //console.log(this.active);
                    switch(action)
                    { 
                        case 'btnOnSearch':
                            this.$refs.grdData.loadData();
                        break;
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
                        ["ACAB0110"],
                        this.selectedCompany
                    );
                    this.lstCCY = commoncode[0];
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
 
