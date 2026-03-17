<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
    <v-container fluid class="pa-0" v-resize="onResize"> 
        <v-row no-gutters>
            <v-col cols="8">
                <v-card>
                    <v-row>
                        <v-col cols="3" class="pl-5"> 
                            <BaseSelect outlined :label="$t('company', 'common')" v-model="selectedCompany" :lstData="cbo_company" item-value="PK" item-text="TEXT" />
                           <!-- <v-select dense cache-items  hide-details  outlined item-value="PK" item-text="TEXT" :label="$t('company', 'common')" 
                           :items="cbo_company"  v-model="selectedCompany" v-on:change="getTransList" @change="getBizPlace"></v-select> -->
                        </v-col>
                        <v-col cols="2" class="pl-0">
                            <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-value="PK" item-text="TEXT" />
                            <!-- <v-select dense :rules="validationRule.require" hide-details outlined item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBizPlace"></v-select> -->
                        </v-col>
                        <v-col cols="3" class="pl-0"> 
                            <BaseInput outlined :label="$t('id_name')" v-model="txt_trans_code"/>
                            <!-- <v-text-field clearable dense hide-details outlined :label="$t('id_name')" v-model="txt_trans_code" @keypress.enter="OnSearch ('L')"></v-text-field>  -->
                        </v-col>  
                        <v-col cols="4" class="pl-0 "> 
                            <div class="d-flex justify-end">
                                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnOnSearchL')" :disabled="isProcessing" />  
                                <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="isProcessing" @onclick="onClickButton('btnAddNewL')"/> 
                                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing"  @onclick="onClickButton('btnSaveL')"/>                                                                           
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing"  @onclick="onClickButton('btnDeleteL')"/> 
                            </div>
                        </v-col>
                    </v-row>  
                </v-card>
            </v-col>
            <v-col cols="4" class="pl-5 pr-5" >
                 <v-card>
                    <v-row>
                       <v-col cols="12" class="pl-5 pb-6">  
                           <div class="d-flex justify-end">
                                <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="this.key_gridleft ==null || isProcessing" @onclick="onClickButton('btnAddNewR')"/> 
                                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="key_gridleft==null || isProcessing"  @onclick="onClickButton('btnSaveR')"/>                                                                           
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="key_gridleft==null || isProcessing"  @onclick="onClickButton('btnDeleteR')"/> 
                            </div>
                        </v-col>
                    </v-row>
                 </v-card>
            </v-col> 
        </v-row>
        <v-row no-gutters>
            <v-col cols="8"> 
                    <v-row>
                        <v-col cols="12"> 
                            <DataGridView
                                ref="grid_left"
                                :max_height="this.windowHeight - 250"
                                :header="[
                                    {
                                        dataField: 'WH_ID',
                                        caption: this.$t('wh_id_l'),
                                        allowEditing: true
                                    }, 
                                    {
                                        dataField: 'WH_NAME',
                                        caption: this.$t('wh_name_l'),
                                        allowEditing: true
                                    },
                                    {
                                        dataField: 'WH_LNAME',
                                        caption: this.$t('wh_lname_l'),
                                        allowEditing: true
                                    },
                                    {
                                        dataField: 'WH_FNAME',
                                        caption: this.$t('wh_fname_l'),
                                        allowEditing: true,
                                    },
                                    {
                                        dataField: 'PL_CD',
                                        caption: this.$t('pl_cd_l'),
                                        allowEditing: false,
                                    },
                                    {
                                        dataField: 'PL_NM',
                                        caption: this.$t('pl_nm_l'),
                                        allowEditing: false,
                                    },
                                    { dataField: 'WH_TYPE', caption: this.$t('wh_type_l'), width:'120',
                                        lookup: { 
                                            dataSource: this.cbo_wh_type, 
                                            displayExpr:'NAME', 
                                            valueExpr: 'CODE' 
                                        },
                                        allowEditing: true,
                                    },
                                    {
                                        dataField: 'DESCRIPTION',
                                        caption: this.$t('description_l'),
                                        allowEditing: true,
                                    },
                                    {
                                        dataField: 'ORD',
                                        caption: this.$t('ord_l'), 
                                        allowEditing: true,
                                    },
                                    {
                                        dataField: 'USE_YN',
                                        caption: this.$t('use_yn_l'),
                                        allowEditing: true,
                                        dataType: 'checkbox',
                                    },

                                ]" 
                                sel_procedure="AC_SEL_6080010"
                                upd_procedure="AC_UPD_6080010"
                                :filter_paras="[
                                   this.txt_trans_code,
                                   this.selectedCompany, 
                                   this.lstBizPlace
                                ]"
                                :update_paras="[
                                    'PK',
                                    'WH_ID',
                                    'WH_NAME',
                                    'WH_LNAME',
                                    'WH_FNAME',
                                    'TAC_ABPL_PK',
                                    'PL_CD',
                                    'PL_NM',
                                    'WH_TYPE',
                                    'DESCRIPTION',
                                    'ORD',
                                    'USE_YN',
                                    'ACC_WH_PK',
                                    'TCO_COMPANY_PK',
                                    'TCO_BUSPLACE_PK'
                                ]"
                                select_mode="Single"
                                @cellDblClick="openDialog"
                                @cellClickData="onCellClickGridLeft"
                            />
                        </v-col>
                    </v-row> 
             </v-col>
            <v-col cols="4" class="pl-5 pr-5" >
                 <v-row>
                        <v-col cols="12"> 
                            <DataGridView
                                ref="grid_right"
                                :max_height="this.windowHeight - 250"
                                :header="[
                                    {
                                        dataField: 'WH_ID',
                                        caption: this.$t('wh_id_r'),
                                        allowEditing: false,
                                        cellTemplate: 'popup',
                                    }, 
                                    {
                                        dataField: 'WH_NAME',
                                        caption: this.$t('wh_name_r'),
                                        allowEditing: false,
                                        cellTemplate: 'popup',
                                    },
                                    {
                                        dataField: 'WH_LNAME',
                                        caption: this.$t('wh_lname_r'),
                                        allowEditing: true,
                                    },
                                    {
                                        dataField: 'WH_FNAME',
                                        caption: this.$t('wh_fname_r'),
                                        allowEditing: true,
                                    },
                                    {
                                        dataField: 'USE_YN',
                                        caption: this.$t('use_yn_r'),
                                        allowEditing: true,
                                        dataType: 'checkbox',
                                    },
                                    {
                                        dataField: 'DESCRIPTION',
                                        caption: this.$t('description_r'),
                                        allowEditing: true,
                                    },

                                ]" 
                                sel_procedure="AC_SEL_6080010_MAPPING"
                                upd_procedure="AC_UPD_6080010_MAPPING"
                                :filter_paras="[
                                   this.key_gridleft,
                                   this.selectedCompany, 
                                   this.lstBizPlace
                                ]"
                                :update_paras="[
                                    'PK',
                                    'TAC_WAREHOUSE_PK',
                                    'TLG_IN_WAREHOUSE_PK',
                                    'WH_ID',
                                    'WH_NAME',
                                    'WH_LNAME',
                                    'WH_FNAME',
                                    'USE_YN',
                                    'DESCRIPTION',
                                    'TCO_COMPANY_PK',
                                    'TCO_BUSPLACE_PK'
                                ]"
                                select_mode="Single"
                                @openpopup="openDialogWH"
                            />
                        </v-col>
                    </v-row> 
            </v-col>
        </v-row>  
        <alert-dialog ref="alertDialog" ></alert-dialog>   
        <warehouse-chose-dialog ref="refWarehouse" @callBackData="callBackWarehouse"></warehouse-chose-dialog>
        <confirm-dialog ref="refConfirmDialog"     @onConfirm="confirmMaster" ></confirm-dialog>
        <cost-center-dialog
            ref="refPLCenter"
            :companyPK="user.TCO_COMPANY_PK"
            @returnData="mappingAccount"
        ></cost-center-dialog>
    </v-container>
</template>
<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>  
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
    import ConfirmDialog        from "@/components/dialog/ConfirmDialog"; 
    import DlgCompany           from "@/components/dialog/CompanyDialog" 
    import AlertDialog          from "@/components/dialog/AlertDialog"; 
    import EmployeeDialog       from "@/components/dialog/EmployeeDialog"; 
    import PlUnitDialog         from "@/components/dialog/PlUnitDialog";
    import WarehouseChoseDialog from '@/components/dialog/WarehouseChoseDialog'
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
                DlgCompany,
                AlertDialog, 
                WarehouseChoseDialog,
                EmployeeDialog
            },
        /*############### data ##########################*/
            data: () => 
            ({ 
                cbo_company         :[],
                selectedCompany     :"",
                cbo_tran_grp        :[],
                cbo_wh_type         :[],
                bizPlaceList        :[],
                lstBizPlace         :"",
                Sel_tran_group      :"",
                txt_trans_code      :"",
                txt_trans_name      :"",
                dxg_gridleft        :[], 
                key_gridleft        :null,
                selectedRow         : "", 
               
               //arr_header           :[],
               
                actionProcess  : '',
                

                
            }),
        /*############### created #######################*/
            created() 
            { 
                 this.getCompanyList();
                 this.selectedCompany = this.user.TCO_COMPANY_PK;
                 this.getTransList();
                 this.getBizPlace();
            },
        /*############### watch ######################*/
             watch:
            {
                 selectedCompany(val)
                 {
                     if(val)
                     {
                        this.getTransList();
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
                    if (e._rowstatus != "i"){
                        this.key_gridleft = e.PK;
                        this.onSearchD();
                    }
                },
                onSearchD(){
                     this.$refs.grid_right.loadData();
                },
                /*************on Process Confirm*******************/
                async onClickButton(action) {

                    this.actionProcess = action;
                    this.actionDialog = true;
                    //console.log(this.active);
                    switch(action)
                    { 
                        case 'btnOnSearchL':
                            this.$refs.grid_left.loadData();
                            console.log(this.key_gridleft);
                        break;
                        case 'btnAddNewL':
                            this.key_gridleft = null;
                            this.$refs.grid_right.loadData();
                            this.$refs.grid_left.addRowStruct({
                                PK: '',  			
                                WH_ID :'',  		
                                WH_NAME:'',      	
                                WH_LNAME:'',   	
                                WH_FNAME:'',  	
                                TAC_ABPL_PK:'',   	
                                PL_CD:'',   		
                                PL_NM:'',  		
                                WH_TYPE:'',   		
                                DESCRIPTION:'',   	
                                ORD:'',   			
                                USE_YN:'',  		
                                ACC_WH_PK:'', 
                                TCO_COMPANY_PK: this.selectedCompany,  
                                TCO_BUSPLACE_PK: this.lstBizPlace
                            });
                      
                        break;
                        case 'btnSaveL':
                            this.$refs.grid_left.saveData();
                        break;
                        case 'btnDeleteL':
                            this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_to_delete"));
                        break;
                        case 'btnAddNewR':
                            this.$refs.grid_right.reRender();
                            this.$refs.refWarehouse.dialogIsShow = true;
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
                    if (this.actionProcess == 'btnDeleteL')
                    {
                        this.$refs.grid_left.deleteRows();
                    } 
                    if (this.actionProcess === 'btnDeleteR') 
                    {
                        this.$refs.grid_right.deleteRows2();
                    }
                   
                },
                    /*#####  Function #######*/
                async getTransList() 
                {   
                    const result =  await this._getCommonCode("ACAB0070",this.selectedCompany);  
                    this.cbo_tran_grp = result;
                    if(result.length >0)
                    {
                        this.Sel_tran_group = result[0].CODE
                    }

                    this.cbo_wh_type = await this._getCommonCode("ACT00001",this.selectedCompany);
                },
                async getCompanyList() 
                {
                    const dso = {  type: "list", selpro: "SYS_SEL_LIST_COMPANY_BY_USER", para: [this.user.PK]  };
                    const result = await this._dsoCall(dso, "select", false);
                    if (result) {
                        this.cbo_company = result;
                        this.selectedCompany = this.cbo_company[0].PK;
                    } else {
                        this.cbo_company = [];
                        this.selectedCompany = "";
                    }
                },
                openDialog(row) {
                    if (row.column.dataField === "PL_CD" ||row.column.dataField === "PL_NM") {
                            this.actionProcess = '';
                            this.$refs.refPLCenter.dialogIsShow = true;
                            this.selectedRow = { ...row };
                        } 
                },
                mappingAccount(item) {
                    let userIdx = this.$refs.grid_left.getDataSource().findIndex((d) => d["PK"] ==  this.selectedRow.data.PK);
                    if (userIdx > -1) {
                        this.$refs.grid_left.setCellSelected("TAC_ABPL_PK",  item.PK);
                        this.$refs.grid_left.setCellSelected("PL_CD",  item.CODE);
                        this.$refs.grid_left.setCellSelected("PL_NM",  item.NAME);
                        }
                },
                openDialogWH() {
                    this.actionProcess = '';
                    this.$refs.refWarehouse.dialogIsShow = true;
                },
                callBackWarehouse(item)
                {
                    if(this.actionProcess == "btnAddNewR")
                    {
                    for (let i = 0;i < item.length; i++)
                        {
                        this.$refs.grid_right.addRowStruct({
                            PK :"", 				
                            TAC_WAREHOUSE_PK    : this.key_gridleft, 	
                            TLG_IN_WAREHOUSE_PK : item[i].PK,
                            WH_ID               : item[i].WH_ID, 			
                            WH_NAME             : item[i].WH_NAME, 			
                            WH_LNAME            : item[i].WH_LNAME, 			
                            WH_FNAME            : item[i].WH_FNAME, 			
                            USE_YN              : "Y",			
                            DESCRIPTION         : "", 	
                            TCO_COMPANY_PK      : this.selectedCompany, 
                            TCO_BUSPLACE_PK     : this.lstBizPlace	
                            }); 
                        } 
                    }
                    else{
                        this.$refs.grid_right.setCellSelected("WH_ID",  item[0].WH_ID); 
                        this.$refs.grid_right.setCellSelected("WH_NAME",  item[0].WH_NAME); 
                        this.$refs.grid_right.setCellSelected("WH_LNAME",  item[0].WH_LNAME); 
                        this.$refs.grid_right.setCellSelected("WH_FNAME",  item[0].WH_FNAME); 
                        this.$refs.grid_right.setCellSelected("TLG_IN_WAREHOUSE_PK",  item[0].PK); 
                    } 
                }
        } 
    };
/*==================================================================== END export default  ========================================================================================*/ 
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
 
