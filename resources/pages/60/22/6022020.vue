<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
    <v-container fluid class="pa-0" v-resize="onResize"> 
        <v-row no-gutters>
            <v-col cols="12">
                <v-card>
                    <v-row>
                        <v-col cols="4" class="pl-5"> 
                           <v-select dense cache-items  hide-details  outlined item-value="PK" item-text="TEXT" :label="$t('company', 'common')" 
                           :items="cbo_company"  v-model="selectedCompany" v-on:change="getTransList" @change="getBizPlace"></v-select>
                        </v-col>
                         <v-col cols="2" class="pl-0">
                            <v-select dense :rules="validationRule.require" hide-details outlined item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBizPlace"></v-select>
                        </v-col>
                        <v-col cols="3" class="pl-0"> 
                            <v-text-field clearable dense hide-details outlined :label="$t('id_name')" v-model=" txtIDName" @keypress.enter="OnSearch ()"></v-text-field> 
                        </v-col>  
                        <v-col cols="3" class="pl-0 "> 
                            <v-btn icon tile color="success" :disabled="btn_rdisable" @click="OnAddNew()" > 
                            <v-icon>mdi-plus-thick</v-icon>
                            </v-btn>
                            <v-btn icon tile color="error" :disabled="btn_rdisable" @click="OnDelete_pop()">
                                <v-icon>mdi-delete</v-icon>
                            </v-btn>
                            <v-btn icon tile :color="currentTheme" :disabled="btn_rdisable" @click="OnSave()">
                            <v-icon>mdi-content-save</v-icon>
                            </v-btn>
                             <v-btn icon tile :color="currentTheme"  @click="OnSearch()" > 
                                <v-icon>mdi-magnify</v-icon>
                            </v-btn>
                        </v-col>
                    </v-row>  
                </v-card>
            </v-col>
        </v-row>
        <v-row no-gutters>
            <v-col cols="5"> 
                <v-row>
                    <v-col cols="12"> 
                        <DataGirdView ref="gridMaster"
                            :header="this.headerGrid"
                            sel_procedure ="AC_SEL_6022020_NO_CACHE"
                            upd_procedure ="AC_UPD_6022020"
                            :struct_obj ="['PK', 'THR_EMPLOYEE_PK','EMP_ID', 'FULL_NAME', 'TES_USER_PK', 'USER_ID', 'TEL_NO','MOBILE','SER_LEVEL','HOLIDAY_FROM','HOLIDAY_TO','PASSWORD_1','PASSWORD_MD5','USE_YN','DESCRIPTION','LEFT_THUMB_Y_N','LEFT_THUMB','LEFT_THUMB_STRING','LEFT_INDEX_Y_N','LEFT_INDEX','LEFT_INDEX_STRING','LEFT_MIDDLE_Y_N','LEFT_MIDDLE','LEFT_MIDDLE_STRING','LEFT_RING_Y_N','LEFT_RING','LEFT_RING_STRING','LEFT_LITTLE_Y_N','LEFT_LITTLE','LEFT_LITTLE_STRING','RIGHT_THUMB_Y_N','RIGHT_THUMB','RIGHT_THUMB_STRING','RIGHT_INDEX_Y_N','RIGHT_INDEX','RIGHT_INDEX_STRING','RIGHT_MIDDLE_Y_N','RIGHT_MIDDLE','RIGHT_MIDDLE_STRING','RIGHT_RING_Y_N','RIGHT_RING','RIGHT_RING_STRING','RIGHT_LITTLE_Y_N','NRIGHT_LITTLE','RIGHT_LITTLE_STRING','B.PHOTO_PK','HTML','SER_TYPE']"
                            select_mode ="Single"
                            :update_paras ="['PK', 'THR_EMPLOYEE_PK','EMP_ID', 'FULL_NAME', 'TES_USER_PK', 'USER_ID', 'TEL_NO','MOBILE','SER_LEVEL','HOLIDAY_FROM','HOLIDAY_TO','PASSWORD_1','PASSWORD_MD5','USE_YN','DESCRIPTION','LEFT_THUMB_Y_N','LEFT_THUMB','LEFT_THUMB_STRING','LEFT_INDEX_Y_N','LEFT_INDEX','LEFT_INDEX_STRING','LEFT_MIDDLE_Y_N','LEFT_MIDDLE','LEFT_MIDDLE_STRING','LEFT_RING_Y_N','LEFT_RING','LEFT_RING_STRING','LEFT_LITTLE_Y_N','LEFT_LITTLE','LEFT_LITTLE_STRING','RIGHT_THUMB_Y_N','RIGHT_THUMB','RIGHT_THUMB_STRING','RIGHT_INDEX_Y_N','RIGHT_INDEX','RIGHT_INDEX_STRING','RIGHT_MIDDLE_Y_N','RIGHT_MIDDLE','RIGHT_MIDDLE_STRING','RIGHT_RING_Y_N','RIGHT_RING','RIGHT_RING_STRING','RIGHT_LITTLE_Y_N','NRIGHT_LITTLE','RIGHT_LITTLE_STRING','B.PHOTO_PK','HTML','SER_TYPE']"
                            :paste_cols   ="['PK', 'THR_EMPLOYEE_PK','EMP_ID', 'FULL_NAME', 'TES_USER_PK', 'USER_ID', 'TEL_NO','MOBILE','SER_LEVEL','HOLIDAY_FROM','HOLIDAY_TO','PASSWORD_1','PASSWORD_MD5','USE_YN','DESCRIPTION','LEFT_THUMB_Y_N','LEFT_THUMB','LEFT_THUMB_STRING','LEFT_INDEX_Y_N','LEFT_INDEX','LEFT_INDEX_STRING','LEFT_MIDDLE_Y_N','LEFT_MIDDLE','LEFT_MIDDLE_STRING','LEFT_RING_Y_N','LEFT_RING','LEFT_RING_STRING','LEFT_LITTLE_Y_N','LEFT_LITTLE','LEFT_LITTLE_STRING','RIGHT_THUMB_Y_N','RIGHT_THUMB','RIGHT_THUMB_STRING','RIGHT_INDEX_Y_N','RIGHT_INDEX','RIGHT_INDEX_STRING','RIGHT_MIDDLE_Y_N','RIGHT_MIDDLE','RIGHT_MIDDLE_STRING','RIGHT_RING_Y_N','RIGHT_RING','RIGHT_RING_STRING','RIGHT_LITTLE_Y_N','NRIGHT_LITTLE','RIGHT_LITTLE_STRING','B.PHOTO_PK','HTML','SER_TYPE']"
                            :auto_load="false"
                            :default_value  ="{ TCO_COMPANY_PK:this.selectedCompany }"
                            :filter_paras="[this.selectedCompany,
                                            this.lstBizPlace,
                                            this.txtIDName
                                            ]"
                            :max_height="limitHeight"
                            @onSelectionChanged ="selectionGrid"  
                            :filterRow="true"
                        /> 
                    </v-col>
                </v-row> 
            </v-col>
            <v-col cols="7" class="pl-5" >
                <v-row>
                    <v-col cols="12"> 
                        <div>
                            <div id="fingerpic">
                                <div id="finger10" class="finger10_normal"></div>
                                <div id="finger9" class="finger9_normal"></div>
                                <div id="finger8" class="finger8_normal"></div>
                                <div id="finger7" class="finger7_normal"></div>
                                <div id="finger6" class="finger6_normal"></div>

                                <div id="finger1" class="finger1_normal"></div>
                                <div id="finger2" class="finger2_normal"></div>
                                <div id="finger3" class="finger3_normal"></div>
                                <div id="finger4" class="finger4_normal"></div>
                                <div id="finger5" class="finger5_normal"></div>
                                
                            </div>
                        </div>
                    </v-col>
                </v-row> 
            </v-col>
        </v-row>  
        <alert-dialog ref="alertDialog" ></alert-dialog>   
        <confirm-dialog ref="dlg_DeleteL" @onConfirm="OnDelete()" ></confirm-dialog>  
        <cost-center-dialog
            ref="refPLCenter"
            :companyPK="user.TCO_COMPANY_PK"
            @returnData="mappingAccount"
        ></cost-center-dialog>
        <user-list-dialog ref="UserListDialog" @callBackData="onSelectItemInfo" ></user-list-dialog>
    </v-container>
</template>
<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 
<style scoped>
	#fingerpic{
		width:609px;
		height:406px;
		background: url("assets/finger_picture_10_03.gif") no-repeat;
	}
	/*----------------LEFT--------------------*/
	#finger10{
		/*LEFT LITTLE*/
		width:42px;
		height:36px;
		position: relative;           
		left:10px;
		top:50px;
	}
	.finger10_normal{
		background: url("assets/finger_picture_05.gif") no-repeat;
	}
	.finger10_active{
		background: url("assets/finger_picture_03.gif") no-repeat;
	}
	#finger9{
		/*LEFT RING*/
		width:42px;
		height:36px;
		position: relative;           
		left:85px;
		top:-30px;
	}
	.finger9_normal{
		background: url("assets/finger_picture_05.gif") no-repeat;
	}
	.finger9_active{
		background: url("assets/finger_picture_03.gif") no-repeat;
	}
	#finger8{
		/*LEFT MIDDLE*/
		width:42px;
		height:36px;
		position: relative;           
		left:178px;
		top:-65px;
	}
	.finger8_normal{
		background: url("assets/finger_picture_05.gif") no-repeat;
	}
	.finger8_active{
		background: url("assets/finger_picture_03.gif") no-repeat;
	}
	#finger7{
		/*LEFT INDEX*/
		width:42px;
		height:36px;
		position: relative;           
		left:255px;
		top:-45px;
	}
	.finger7_normal{
		background: url("assets/finger_picture_05.gif") no-repeat;
	}
	.finger7_active{
		background: url("assets/finger_picture_03.gif") no-repeat;
	}
	
	#finger6{
		/*LEFT  THUMB*/
		width:42px;
		height:36px;
		position: relative;           
		left:255px;
		top:50px;
	}
	.finger6_normal{
		background: url("assets/finger_picture_05.gif") no-repeat;
	}
	.finger6_active{
		background: url("assets/finger_picture_03.gif") no-repeat;
	}
	
	
	/*----------------RIGHT--------------------*/
	
	#finger5{
		/*RIGHT LITTLE*/
		width:42px;
		height:36px;
		position: relative;     
		float:right; 		
		left:170px;
		top:-125px;
	}
	.finger5_normal{
		background: url("assets/finger_picture_05.gif") no-repeat;
	}
	.finger5_active{
		background: url("assets/finger_picture_03.gif") no-repeat;
	}
	#finger4{
		/*RIGHT RING*/
		width:42px;
		height:36px;
		position: relative;  
		float:right;       		
		left:50px;
		top:-170px;
	}
	.finger4_normal{
		background: url("assets/finger_picture_05.gif") no-repeat;
	}
	.finger4_active{
		background: url("assets/finger_picture_03.gif") no-repeat;
	}
	#finger3{
		/*RIGHT MIDDLE*/
		width:42px;
		height:36px;
		position: relative;   
		float:right;        
		left:-80px;
		top:-170px;
	}
	.finger3_normal{
		background: url("assets/finger_picture_05.gif") no-repeat;
	}
	.finger3_active{
		background: url("assets/finger_picture_03.gif") no-repeat;
	}
	#finger2{
		/*RIGHT INDEX*/
		width:42px;
		height:36px;
		position: relative;           
		float:right;
		left:-200px;
		top:-115px;
	}
	.finger2_normal{
		background: url("assets/finger_picture_05.gif") no-repeat;
	}
	.finger2_active{
		background: url("assets/finger_picture_03.gif") no-repeat;
	}
	
	#finger1{
		/*RIGHT  THUMB*/
		width:42px;
		height:36px;
		position: relative;           
		left:-245px;
		z-index:3;
		float:right;
		top:20px;
	}
	.finger1_normal{
		background: url("assets/finger_picture_05.gif") no-repeat;
	}
	.finger1_active{
		background: url("assets/finger_picture_03.gif") no-repeat;
	}
	
	
	</style>
<script>  
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
    import ConfirmDialog        from "@/components/dialog/ConfirmDialog"; 
    import DlgCompany           from "@/components/dialog/CompanyDialog" 
    import AlertDialog          from "@/components/dialog/AlertDialog"; 
    import PlUnitDialog         from "@/components/dialog/PlUnitDialog";
    import WarehouseChoseDialog from '@/components/dialog/WarehouseChoseDialog';
    import DataGirdView         from '@/components/control/DataGridView.vue';
    import UserListDialog     from "@/components/dialog/UserListDialog";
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
            DataGirdView,
            UserListDialog
        },
        /*############### data ##########################*/
        data: () => 
        ({ 
            cbo_company         :[],
            selectedCompany     :"",
            cbo_tran_grp        :[],
            cbo_wh_type         :[],
            Sel_tran_group      :"",
            txtIDName           :"",
            txt_trans_name      :"",
            dxg_gridleft        :[], 
            key_gridleft        :0,
            Selected_gridleft   :[], 
            Selected_gridright  :[],  
            dxg_gridright       :[],  
            key_gridright       :"",  
            btn_rdisable        :false,
            row_idx_r           :-1,
            selectedEmployee: "", 
            dlg_warning         :false, 
            __KEY__gridright    :"",
            arr_header           :[],
            bizPlaceList         :[],
            lstBizPlace          :"",
            headerGrid           :[], 
            
        }),
        /*############### created #######################*/
        created() 
        { 
                this.getCompanyList();
                this.selectedCompany = this.user.TCO_COMPANY_PK;
                this.getTransList();
                this.getBizPlace();
                this.arr_header = 
                [ 
                {
                    field: "USER_ID",
                    caption: this.$t("user_id", "common"),
                    width: "100"
                },
                {
                    field: "EMP_ID",
                    caption: this.$t("emp_id", "common"),
                    width: "100"
                },
                {
                    field: "FULL_NAME",
                    caption: this.$t("full_name", "common"),
                    width: "200"
                },
                {
                    field: "ORG_NM",
                    caption: this.$t("org_nm", "common"),
                    width: "200"
                } 
            ];
            this.itemInfoHeader();
                
        },
        /*############### watch ######################*/
        watch:
        {
            key_gridleft(val)
            {
                // this.btn_rdisable =val>0?false:true;
            }
        },
        /*############### computed ######################*/
        computed:
        { 
            
                user() { return this.$store.getters["auth/user"] },
                limitHeight() { return this.windowHeight - 180 }, 
                
            
        },
        /*############### mounted #######################*/
        mounted() 
        {   
            
        }, 
        /*############### methods #######################*/
        methods: 
        { 
            /*###### event grid #######*/  
            initNewRowR(e) 
            {
                e.data._rowstatus = "I"
            },
            rowUpdatedR(e) {  
                if(!e.cancel) 
                {
                    if(e.data._rowstatus !== "I") 
                    {
                        e.data._rowstatus = 'U'
                    }
                }
            },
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
            /*#####  Function #######*/
            callback_dlg_emp(obj) 
            {    
                for(var i = 0; i < obj.length; i++)
                { 
                    var item = obj[i];
                    if(this.row_idx_r >-1 && i == 0)
                    { 
                        this.$refs.grid_right.instance.cellValue(this.row_idx_r,"USER_ID"        , item.USER_ID);
                        this.$refs.grid_right.instance.cellValue(this.row_idx_r,"EMP_ID"         , item.EMP_ID);
                        this.$refs.grid_right.instance.cellValue(this.row_idx_r,"FULL_NAME"      , item.FULL_NAME); 
                        this.dxg_gridright[this.row_idx_r].TCO_BSUSER_PK = item.PK;
                        this.$refs.grid_right.instance.saveEditData(); 
                        this.row_idx_r = -1;
                        
                    }
                    else
                    {
                        var e = {};
                            e._rowstatus      = 'I' 
                            e.TAC_ABTRTYPEU_PK= "";
                            e.TAC_ABTRTYPE_PK = this.key_gridleft;
                            e.USER_ID         = item.USER_ID;
                            e.EMP_ID          = item.EMP_ID;
                            e.FULL_NAME       = item.FULL_NAME;
                            e.TCO_BSUSER_PK   = item.PK; 
                        if(!this.dxg_gridright.find(x => x.USER_ID == item.USER_ID)) 
                        {
                            this.dxg_gridright.push(e); 
                        } 

                    } 
                } 
                this.$refs.grid_right.instance.refresh() 
            }, 
            dlg_emp(e) 
            {  
                this.row_idx_r                        = e.rowIndex;
                this.__KEY__gridright                 = e.data.__KEY__;
                this.$refs.dlg_employee.dialogIsShow = true; 
                this.$refs.dlg_employee.p_trtype_pk = !this.key_gridleft?0:this.key_gridleft; 
            },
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
                const dso = {  type: "list", selpro: "SYS_SEL_LIST_COMPANY", para: [this.user.PK]  };
                const result = await this._dsoCall(dso, "select", false);
                if (result) {
                    this.cbo_company = result;
                    this.selectedCompany = this.cbo_company[0].PK;
                } else {
                    this.cbo_company = [];
                    this.selectedCompany = "";
                }
            },
                SetBackGround_Row(flag, idx) 
            {
                const element = this.$refs.grid_right.instance.getRowElement(idx)
                if(element) 
                {
                    if(flag) 
                    {
                        // element[0].classList.add('mark-delete')
                        element[0].style.background = "#ff5252"
                        element[0].style.color = "#fff"
                    } else 
                    {
                        // element[0].classList.remove('mark-delete')
                        element[0].style.background = ""
                        element[0].style.color = ""
                    }
                }
            },
            /*##### select insert update delete ######*/ 
            
            
            OnSearch ()
            {
                    this.$refs.gridMaster.loadData();      
            },
            OnAddNew ()
            {   
                this.$refs.UserListDialog.dialogIsShow = true;  
               
            },
            
            OnDelete_pop()
            {  
                this.dlg_warning =this.selectedRowsData.length == 0 ? true:false;
                if(!this.dlg_warning)
                {
                    this.$refs.dlg_DeleteL.showConfirm(this.$t("do_you_want_to_delete"), "warning"); 
                }   
            },
            OnDelete ()
            {
                this.$refs.gridMaster.deleteRows();
            },
            async OnSave()
            {       
                this.$refs.gridMaster.saveData();
            }, 
            
            mappingAccount(item) {
            const userIdx = this.dxg_gridleft.findIndex(x => x.PK === this.selectedEmployee.data.PK);
            if (userIdx > -1) {
                if (this.dxg_gridleft[userIdx]._rowstatus !== "i") {
                this.dxg_gridleft[userIdx]._rowstatus = "u";
                this.dxg_gridleft[userIdx].TAC_ABPL_PK =item.PK;
                this.dxg_gridleft[userIdx].PL_CD = item.CODE;
                this.dxg_gridleft[userIdx].PL_NM = item.NAME;
                    }
                }
            },
            checkUpdatedItem(data) {
            if (!data.cancel) {
                if (data.data._rowstatus !== "i") {
                    data.data._rowstatus = "u";
                    }
                }
            },
            valueChanged(e, colName, rowIndex) {
                const newValue = e ? "Y" : "N";
                this.changeValue(newValue, colName, rowIndex, true);
                },
            changeValue(value, key, idx, isModified) {
            this.dxg_gridleft.map((item, index) => {
                if (index === idx) {
                this.$set(item, key, value);
                if (isModified && item.PK) {
                    item._rowstatus = "u";
                }
                }
            });
            },
            valueChangedr(e, colName, rowIndex) {
                const newValue = e ? "Y" : "N";
                this.changeValuer(newValue, colName, rowIndex, true);
                },
            changeValuer(value, key, idx, isModified) {
            this.dxg_gridright.map((item, index) => {
                if (index === idx) {
                this.$set(item, key, value);
                if (isModified && item.PK) {
                    item._rowstatus = "u";
                }
                }
            });
            },
            selectionGrid(e) {
                this.selectedRowsData = e.selectedRowsData;
            },
            onSelectItemInfo(item) {     
                if(this.selectedItemAcc === undefined)
                {
                    for ( let i = 0; i < item.length; i++ )
                    {
                        this.$refs.gridMaster.addRowStruct({
                            PK					: '', 
                            THR_EMPLOYEE_PK		: item[i].PK,
                            EMP_ID				: item[i].EMP_ID, 
                            FULL_NAME			: item[i].EMP_NAME, 
                            TES_USER_PK			: item[i].TES_USER_PK, 
                            USER_ID				: item[i].USER_ID, 
                            TEL_NO				: item[i].TEL,
                            MOBILE				: item[i].MOBILE,
                            SER_LEVEL			: '',
                            HOLIDAY_FROM		: '',
                            HOLIDAY_TO			: '',
                            PASSWORD_1			: '',
                            PASSWORD_MD5		: '',
                            USE_YN				: '',
                            DESCRIPTION			: '',
                            LEFT_THUMB_Y_N		: '',
                            LEFT_THUMB			: '',
                            LEFT_THUMB_STRING	: '',
                            LEFT_INDEX_Y_N		: '',
                            LEFT_INDEX			: '',
                            LEFT_INDEX_STRING	: '',
                            LEFT_MIDDLE_Y_N		: '',
                            LEFT_MIDDLE			: '',
                            LEFT_MIDDLE_STRING	: '',
                            LEFT_RING_Y_N		: '',
                            LEFT_RING			: '',
                            LEFT_RING_STRING	: '',
                            LEFT_LITTLE_Y_N		: '',
                            LEFT_LITTLE			: '',
                            LEFT_LITTLE_STRING	: '',
                            RIGHT_THUMB_Y_N		: '',
                            RIGHT_THUMB			: '',
                            RIGHT_THUMB_STRING	: '',
                            RIGHT_INDEX_Y_N		: '',
                            RIGHT_INDEX			: '',
                            RIGHT_INDEX_STRING	: '',
                            RIGHT_MIDDLE_Y_N	: '',
                            RIGHT_MIDDLE		: '',
                            RIGHT_MIDDLE_STRING	: '',
                            RIGHT_RING_Y_N		: '',
                            RIGHT_RING			: '',
                            RIGHT_RING_STRING	: '',
                            RIGHT_LITTLE_Y_N	: '',
                            NRIGHT_LITTLE		: '',
                            RIGHT_LITTLE_STRING	: '',
                            PHOTO_PK			: '',
                            HTML				: '',
                            SER_TYPE			: ''
                        });
                    }
                }else
                {
                    const selItem = this.selectedItemAcc
                    const itemAccIdx = this.itemInfoList.findIndex(x => x.PK === selItem.PK)
                    if(itemAccIdx > -1)
                    {
                        if(!this.itemInfoList[itemAccIdx]._rowstatus)
                        {
                            if(this.itemInfoList[itemAccIdx].PK == "")
                            {
                                this.itemInfoList[itemAccIdx]._rowstatus = "i"
                                for ( let i = 0; i < item.length; i++)
                                {
                                    this.$refs.gridMaster.addRowStruct({
                                        PK					: '', 
                                        THR_EMPLOYEE_PK		: item[i].PK,
                                        EMP_ID				: item[i].EMP_ID, 
                                        FULL_NAME			: item[i].EMP_NAME, 
                                        TES_USER_PK			: item[i].TES_USER_PK, 
                                        USER_ID				: item[i].USER_ID, 
                                        TEL_NO				: item[i].TEL,
                                        MOBILE				: item[i].MOBILE,
                                        SER_LEVEL			: '',
                                        HOLIDAY_FROM		: '',
                                        HOLIDAY_TO			: '',
                                        PASSWORD_1			: '',
                                        PASSWORD_MD5		: '',
                                        USE_YN				: '',
                                        DESCRIPTION			: '',
                                        LEFT_THUMB_Y_N		: '',
                                        LEFT_THUMB			: '',
                                        LEFT_THUMB_STRING	: '',
                                        LEFT_INDEX_Y_N		: '',
                                        LEFT_INDEX			: '',
                                        LEFT_INDEX_STRING	: '',
                                        LEFT_MIDDLE_Y_N		: '',
                                        LEFT_MIDDLE			: '',
                                        LEFT_MIDDLE_STRING	: '',
                                        LEFT_RING_Y_N		: '',
                                        LEFT_RING			: '',
                                        LEFT_RING_STRING	: '',
                                        LEFT_LITTLE_Y_N		: '',
                                        LEFT_LITTLE			: '',
                                        LEFT_LITTLE_STRING	: '',
                                        RIGHT_THUMB_Y_N		: '',
                                        RIGHT_THUMB			: '',
                                        RIGHT_THUMB_STRING	: '',
                                        RIGHT_INDEX_Y_N		: '',
                                        RIGHT_INDEX			: '',
                                        RIGHT_INDEX_STRING	: '',
                                        RIGHT_MIDDLE_Y_N	: '',
                                        RIGHT_MIDDLE		: '',
                                        RIGHT_MIDDLE_STRING	: '',
                                        RIGHT_RING_Y_N		: '',
                                        RIGHT_RING			: '',
                                        RIGHT_RING_STRING	: '',
                                        RIGHT_LITTLE_Y_N	: '',
                                        NRIGHT_LITTLE		: '',
                                        RIGHT_LITTLE_STRING	: '',
                                        PHOTO_PK			: '',
                                        HTML				: '',
                                        SER_TYPE			: ''
                                    });
                                }
                            }else
                            {
                                this.$refs.gridMaster.setCellSelected("THR_EMPLOYEE_PK",    item[0].PK)  	
                                this.$refs.gridMaster.setCellSelected("EMP_ID",             item[0].EMP_ID)           
                                this.$refs.gridMaster.setCellSelected("FULL_NAME",          item[0].FULL_NAME)           
                                this.$refs.gridMaster.setCellSelected("TES_USER_PK",        item[0].TES_USER_PK)           
                                this.$refs.gridMaster.setCellSelected("USER_ID",            item[0].USER_ID)             
                                this.$refs.gridMaster.setCellSelected("TEL_NO",             item[0].TEL_NO)
                                this.$refs.gridMaster.setCellSelected("MOBILE",             item[0].MOBILE)   
                            } 
                        } 
                    }  
                } 
            },
            selectionChanged(data) {
                this.selectedItemAcc = {...data};  
            },  
            itemInfoHeader() {
                const self = this;
                this.headerGrid = 
                    [{
                        dataField: "EMP_ID",
                        width: 100,
                        allowEditing: true,
                        caption: this.$t("EMP_ID"),
                    },
                    {
                        dataField: "FULL_NAME",
                        width: 150,
                        allowEditing: false,
                        caption: this.$t("FULL_NAME"),
                    },
                    {
                        dataField: "USER_ID",
                        width: 80,
                        allowEditing: true,
                        caption: this.$t("USER_ID"),
                    },
                    {
                        dataField: "TEL_NO",
                        width: 100,
                        allowEditing: false,
                        caption: this.$t("TEL_NO"),
                    },
                    {
                        dataField: "MOBILE",
                        allowEditing: false,
                        width: 100,
                        caption: this.$t("MOBILE"),
                    },
                    {
                        dataField: "USE_YN",
                        allowEditing: true,
                        caption: this.$t("USE_YN"),
                        width: 80,
                        dataType: "checkbox"
                    }
                ];
                return this.headerGrid;
            },
                
        } 
    };
/*==================================================================== END export default  ========================================================================================*/ 
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
 
