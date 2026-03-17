<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
    <v-container fluid class="pa-0" v-resize="onResize"> 
        <v-row no-gutters>
            <v-col cols="5">
                <v-card>
                    <v-row>
                        <v-col cols="6" class="pl-5"> 
                            <BaseSelect outlined :label="$t('company', 'common')" v-model="selectedCompany" :lstData="cbo_company" item-text="TEXT" item-value="PK"/>
                           <!-- <v-select dense cache-items  hide-details  outlined item-value="PK" item-text="TEXT" :label="$t('company', 'common')" 
                           :items="cbo_company"  v-model="selectedCompany" v-on:change="getTransList" ></v-select> -->
                        </v-col>
                        <v-col cols="6" class="pl-5 pr-5"> 
                            <BaseSelect outlined :label="$t('trans_group', 'common')" v-model="Sel_tran_group" :lstData="cbo_tran_grp" item-text="NAME" item-value="CODE"/>
                           <!-- <v-select dense cache-items  hide-details  outlined item-value="CODE" item-text="NAME" :label="$t('trans group', 'common')" 
                           :items="cbo_tran_grp"  v-model="Sel_tran_group" v-on:change="OnSearch ('L')" ></v-select> -->
                        </v-col>  
                    </v-row> 
                    <v-row>
                        <v-col cols="6" class="pl-5">
                            <BaseInput outlined :label="$t('trans_code')" v-model="txt_trans_code" @keyPressEnter="onClickButton('btnOnSearchL')" />
                            <!-- <v-text-field clearable dense hide-details outlined :label="$t('trans_code')" v-model="txt_trans_code" @keypress.enter="OnSearch ('L')"></v-text-field>  -->
                        </v-col>
                        <v-col cols="4" class="pl-5"> 
                            <BaseInput outlined :label="$t('trans_nm')" v-model="txt_trans_name" @keyPressEnter="onClickButton('btnOnSearchL')" />
                            <!-- <v-text-field clearable dense hide-details outlined :label="$t('trans_nm')" v-model="txt_trans_name" @keypress.enter="OnSearch ('L')"></v-text-field>  -->
                        </v-col> 
                        <v-col cols="2"  > 
                            <div class="d-flex justify-end">
                                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnOnSearchL')" :disabled="isProcessing" />  
                            </div>
                            <!-- <v-btn icon tile :color="currentTheme"  @click="OnSearch('L')" > 
                                <v-icon>mdi-magnify</v-icon>
                            </v-btn> -->
                        </v-col>
                        
                    </v-row>  
                </v-card>
            </v-col>
            <v-col cols="7" class="pl-5" >
                 <v-card>
                     <v-row>
                         <v-col cols="12"></v-col>
                    </v-row> 
                     <v-row>
                         <v-col cols="12"></v-col>
                    </v-row> 
                    <v-row>
                         <v-col cols="12"></v-col>
                    </v-row> 
                    <v-row>
                       <v-col cols="12" class="pl-10 "> 
                            <div class="d-flex justify-end">
                                <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="btn_rdisable" @onclick="onClickButton('btnAddNew')"/> 
                                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btn_rdisable"  @onclick="onClickButton('btnSave')"/>                                                                           
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="btn_rdisable"  @onclick="onClickButton('btnDelete')"/> 
                            </div>
                            <!-- <v-btn icon tile color="success"        :disabled="btn_rdisable" @click="OnAddNew('R')" > 
                            <v-icon>mdi-plus-thick</v-icon>
                            </v-btn>
                            <v-btn icon tile color="error"          :disabled="btn_rdisable" @click="OnDelete_pop('R')">
                            <v-icon>mdi-delete</v-icon>
                            </v-btn>
                            <v-btn icon tile :color="currentTheme"  :disabled="btn_rdisable" @click="OnSave('R')">
                            <v-icon>mdi-content-save</v-icon>
                            </v-btn> -->
                        </v-col>
                    </v-row>
                 </v-card>
            </v-col> 
        </v-row>
        <v-row no-gutters>
            <v-col cols="5"> 
                    <v-row>
                        <v-col cols="12"> 
                            <DataGridView
                                ref="grid_left"
                                :max_height="this.windowHeight - 250"
                                :header="[
                                    {
                                        dataField: 'TR_TYPE',
                                        caption: this.$t('tr_type'),
                                        allowEditing: true
                                    }, 
                                    {
                                        dataField: 'TR_TPNM',
                                        caption: this.$t('tr_tpnm'),
                                        allowEditing: true
                                    },

                                ]" 
                                sel_procedure="AC_SEL_6015070_1"
                                :filter_paras="[
                                   this.selectedCompany, 
                                   this.Sel_tran_group, 
                                   this.txt_trans_code, 
                                   this.txt_trans_name
                                ]"
                                select_mode="MultipleHideBox"
                                :auto_load="false"
                                @is_process="isProcessing = $event"
                                @cellClickData="onCellClickGridLeft"
                            />
                            <!-- <DxDataGrid 
                                        ref="grid_left"  :data-source="dxg_gridleft"  :height="limitHeight"   
                                      @selection-changed="OnChanged_gridleft"
                                       :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" 
                                         column-resizing-mode="widget" :hoverStateEnabled="true" 
                                         
                                        :no-data-text="$t('no_data', 'common')"  
                                        :selection="{ mode: 'single' }"  
                                        :show-borders="true" :show-column-lines="true" :show-row-lines="true"
                                          
                            >   
                                 
                                <DxColumn data-field="TR_TYPE"  :caption="$t('tr_type')"></DxColumn>
                                <DxColumn data-field="TR_TPNM"  :caption="$t('tr_tpnm')"></DxColumn> 
                                <DxEditing mode="cell"  start-edit-action="dblClick" :allow-updating="false" />
                                <DxScrolling mode="infinite" />
                            </DxDataGrid>   -->
                        </v-col>
                    </v-row> 
             </v-col>
            <v-col cols="7" class="pl-5" >
                 <v-row>
                        <v-col cols="12"> 
                             <DataGridView
                                ref="grid_right"
                                :max_height="this.windowHeight - 250"
                                :header="[
                                    {
                                        dataField: 'USER_ID',
                                        caption: this.$t('user_id'),
                                        allowEditing: false,
                                    }, 
                                    {
                                        dataField: 'EMP_ID',
                                        caption: this.$t('emp_id'),
                                        allowEditing: false,
                                    },
                                    {
                                        dataField: 'FULL_NAME',
                                        caption: this.$t('full_name'),
                                        allowEditing: false,
                                    },
                                ]" 
                                sel_procedure="AC_SEL_6015070_2"
                                upd_procedure="AC_UPD_6015070_1"
                                :filter_paras="[
                                   this.key_gridleft,
                                ]"
                                :update_paras="[
                                    'TAC_ABTRTYPEU_PK',
                                    'USER_ID',
                                    'TCO_BSUSER_PK',
                                    'TAC_ABTRTYPE_PK'
                                ]"
                                select_mode="Multiple"
                                :auto_load="false"
                                @is_process="isProcessing = $event"
                                @cellDblClick="openDialogEMP"
                            />
                            <!-- <DxDataGrid 
                                        ref="grid_right"  :data-source="dxg_gridright" :height="limitHeight"  
                                         @init-new-row="initNewRowR" @row-inserted="rowInsertedR" @row-updated="rowUpdatedR" 
                                        @selection-changed="OnChanged_gridright" :onCellDblClick="dlg_emp" 
                                         :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" 
                                         column-resizing-mode="widget" :hoverStateEnabled="true" 
                                         
                                        :no-data-text="$t('no_data', 'common')"  :selection="{ mode: 'multiple' }"  
                                        :show-borders="true" :show-column-lines="true" :show-row-lines="true" 
                            >    
                                
                                <DxColumn data-field="USER_ID"         :caption="$t('user_id')"    :allow-editing="false"> </DxColumn>
                                <DxColumn data-field="EMP_ID"          :caption="$t('emp_id')"     :allow-editing="false"></DxColumn>
                                <DxColumn data-field="FULL_NAME"       :caption="$t('full_name')"  :allow-editing="false"> </DxColumn> 
                                <DxEditing mode="cell"   :allow-updating="false"  />
                                <DxScrolling mode="infinite" />
                            </DxDataGrid>   -->
                        </v-col>
                    </v-row> 
            </v-col>
        </v-row>  
        <!-- <employee-dialog ref="dlg_employee" @callBackData="callback_dlg_emp" :multiSelectMode=true :headers="arr_header"></employee-dialog>  -->
        <alert-dialog ref="alertDialog" ></alert-dialog>   
        <!-- <confirm-dialog ref="dlg_DeleteD" @onConfirm="OnDelete('R')" ></confirm-dialog>   -->
    <confirm-dialog ref="refConfirmDialog"     @onConfirm="confirmMaster" ></confirm-dialog>
    <employee-dialog ref="employeeDialog" :companyPK="selectedCompany" :multiSelectMode="true" @callBackData="handleReturnedEmployees" :headers="arr_header"></employee-dialog>
    </v-container>
</template>
<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>  
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
    import ConfirmDialog    from "@/components/dialog/ConfirmDialog"; 
    import DlgCompany       from "@/components/dialog/CompanyDialog" 
    import AlertDialog      from "@/components/dialog/AlertDialog"; 
    import EmployeeDialog   from "@/components/dialog/EmployeeDialog"; 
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
                DlgCompany,
                AlertDialog, 
                EmployeeDialog
            },
        /*############### data ##########################*/
            data: () => 
            ({ 
                cbo_company         :[],
                selectedCompany     :"",
                cbo_tran_grp        :[],
                Sel_tran_group      :"",
                txt_trans_code      :"",
                txt_trans_name      :"",
                //dxg_gridleft        :[], 
                key_gridleft        :0,
                Selected_gridleft   :[], 
                 
                Selected_gridright  :[],  
                //dxg_gridright       :[],  
                key_gridright       :"",  
                btn_rdisable        :true,
                row_idx_r           :-1,
                 
                dlg_warning         :false, 

                __KEY__gridright    :"",
               
               arr_header           :[],
               actionProcess  : '',
                
            }),
        /*############### created #######################*/
            created() 
            { 
                 this.getCompanyList();
                 this.selectedCompany = this.user.TCO_COMPANY_PK;
                 this.getTransList();
                 this.arr_header = [ 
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
                 
                //console.log(1);
              // alert("sas"); 
            },
        /*############### watch ######################*/
             watch:
            {
                key_gridleft(val)
                {
                        this.btn_rdisable =val>0?false:true;
                },
                selectedCompany(val){
                    if(val){
                        this.getTransList();
                    }
                }
            },
        /*############### computed ######################*/
            computed:
            { 
                
                 user() { return this.$store.getters["auth/user"] },
                 limitHeight() { return this.windowHeight - 270 }, 
            },
        /*############### mounted #######################*/
            mounted() 
            {   
                
            }, 
        /*############### methods #######################*/
            methods: 
            { 
                /*###### event grid #######*/  
                // initNewRowR(e) 
                // {
                //     e.data._rowstatus = "I"
                // },
                // rowUpdatedR(e) {  
                //     if(!e.cancel) 
                //     {
                //         if(e.data._rowstatus !== "I") 
                //         {
                //             e.data._rowstatus = 'U'
                //         }
                //     }
                // },
                // rowInsertedR(e) 
                // {
                    
                // },
                // OnChanged_gridright(e) 
                // { 
                //     this.Selected_gridright = e.selectedRowsData; 
                //     //console.log( this.Selected_gridright)
                // },  
                onCellClickGridLeft(e) 
                { 
                    this.key_gridleft = e.PK;
                    this.$refs.grid_right.loadData();
                    // this.key_gridleft = e.selectedRowsData[0].PK;
                    // this.DXG_GridData('R');
                    this.btn_rdisable = this.key_gridleft > 0 ?false:true; 
                    
                }, 
            async onClickButton(action) {

                this.actionProcess = action;
                this.actionDialog = true;
                //console.log(this.active);
                switch(action)
                { 
                    case 'btnOnSearchL':
                        this.$refs.grid_left.loadData();
                    break;
                    case 'btnAddNew':
                        this.$refs.grid_right.reRender();
                        this.$refs.employeeDialog.p_trtype_pk = !this.key_gridleft?0:this.key_gridleft;  
                        this.$refs.employeeDialog.dialogIsShow = true
                    break;
                    case 'btnSave':
                        this.$refs.grid_right.saveData();
                    break;
                    case 'btnDelete':
                        this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_to_delete"));
                    break;
                }
            },
            async confirmMaster() {
                if (this.actionProcess === 'btnDelete') 
                {
                    this.$refs.grid_right.deleteRows2();
                }
                
            },  
            openDialogEMP(row) {
                this.Selected_gridright = row;
                this.multiSelectMode = false;
                this.actionProcess = '';
                this.$refs.employeeDialog.dialogIsShow = true;
                this.$refs.employeeDialog.p_trtype_pk = !this.key_gridleft?0:this.key_gridleft;  
            }, 
            handleReturnedEmployees(items) {
                if(this.actionProcess == "btnAddNew")
                {
                for (let i = 0;i < items.length; i++)
                    {
                    this.$refs.grid_right.addRowStruct({
                        TAC_ABTRTYPEU_PK    : "",
                        TAC_ABTRTYPE_PK     : this.key_gridleft,
                        USER_ID             : items[i].USER_ID,
                        EMP_ID              : items[i].EMP_ID,
                        FULL_NAME           : items[i].FULL_NAME,
                        TCO_BSUSER_PK       : items[i].PK
                        }); 
                    } 
                }
                else{
                    this.$refs.grid_right.setCellSelected("USER_ID",  items[0].USER_ID); 
                    this.$refs.grid_right.setCellSelected("EMP_ID",  items[0].EMP_ID); 
                    this.$refs.grid_right.setCellSelected("FULL_NAME",  items[0].FULL_NAME); 
                    this.$refs.grid_right.setCellSelected("TCO_BSUSER_PK",  items[0].PK); 
                } 
            }, 
            async getCompanyList() 
            {
                const dso = {  type: "list", selpro: "SYS_SEL_LIST_COMPANY", para: [this.user.PK]  };
                const result = await this._dsoCall(dso, "select", false);
                if (result) {
                    this.cbo_company = result;
                    this.selectedCompany =  this.cbo_company[0].PK;
                } else {
                    this.cbo_company = [];
                    this.selectedCompany = "";
                }
            },
            async getTransList() 
            {   
                const result =  await this._getCommonCode("ACAB0070",this.selectedCompany);  
                this.cbo_tran_grp = result;
                if(result.length >0)
                {
                    this.Sel_tran_group = result[0].CODE
                }
            },
//         callback_dlg_emp(obj) 
//         {    
//             for(var i = 0; i < obj.length; i++)
//             { 
//                 var item = obj[i];
//                 if(this.row_idx_r >-1 && i == 0)
//                 { 
//                     this.$refs.grid_right.instance.cellValue(this.row_idx_r,"USER_ID"        , item.USER_ID);
//                     this.$refs.grid_right.instance.cellValue(this.row_idx_r,"EMP_ID"         , item.EMP_ID);
//                     this.$refs.grid_right.instance.cellValue(this.row_idx_r,"FULL_NAME"      , item.FULL_NAME); 
//                     this.dxg_gridright[this.row_idx_r].TCO_BSUSER_PK = item.PK;
//                     //this.$refs.grid_right.instance.cellValue(this.row_idx_r,"TCO_BSUSER_PK"  , item.PK); 
//                     this.$refs.grid_right.instance.saveEditData(); 
//                     this.row_idx_r = -1;
                    
//                 }
//                 else
//                 {
//                     var e = {};
//                         e._rowstatus      = 'I' 
//                         e.TAC_ABTRTYPEU_PK= "";
//                         e.TAC_ABTRTYPE_PK = this.key_gridleft;
//                         e.USER_ID         = item.USER_ID;
//                         e.EMP_ID          = item.EMP_ID;
//                         e.FULL_NAME       = item.FULL_NAME;
//                         e.TCO_BSUSER_PK   = item.PK; 
//                     if(!this.dxg_gridright.find(x => x.USER_ID == item.USER_ID)) 
//                     {
//                         this.dxg_gridright.push(e); 
//                     } 

//                 } 
//             } 
//             //console.log(this.dxg_gridright);
//             this.$refs.grid_right.instance.refresh() 
//             //this.$refs.grid_right.instance.saveEditData(); 
//         }, 
//         dlg_emp(e) 
//         {  
//             this.row_idx_r                        = e.rowIndex;
//             this.__KEY__gridright                 = e.data.__KEY__;
//             this.$refs.dlg_employee.dialogIsShow = true; 
//             this.$refs.dlg_employee.p_trtype_pk = !this.key_gridleft?0:this.key_gridleft; 
//         },
//          SetBackGround_Row(flag, idx) 
//         {
//             const element = this.$refs.grid_right.instance.getRowElement(idx)
//             if(element) 
//             {
//                 if(flag) 
//                 {
//                     // element[0].classList.add('mark-delete')
//                     element[0].style.background = "#ff5252"
//                     element[0].style.color = "#fff"
//                 } else 
//                 {
//                     // element[0].classList.remove('mark-delete')
//                     element[0].style.background = ""
//                     element[0].style.color = ""
//                 }
//             }
//         },
//         /*##### select insert update delete ######*/ 
//         async DXG_GridData(obj)
//         {
//             var sp = "";
//             var param = [];
//              switch(obj)
//             {
//                 case'L': 
//                     this.sp = "AC_SEL_6015070_1";
//                     this.param =[this.selectedCompany, this.Sel_tran_group, this.txt_trans_code, this.txt_trans_name];
//                 break; 
//                 case'R':
//                     this.sp = "AC_SEL_6015070_2";
//                     this.param =[this.key_gridleft];
//                 break;
//             }
//             const dso = {
//                         type: 'grid', 
//                         selpro: this.sp,
//                         para: this.param
//                     }
//             obj=='L'?this.dxg_gridleft = await this._dsoCall(dso, 'select', false):this.dxg_gridright = await this._dsoCall(dso, 'select', false) ;
//             //console.log(this.dxg_gridright);
//         },
//         OnSearch (obj)
//         {
                
//             switch(obj)
//             {
//                 case'L':
//                 //debugger
//                     //this.$refs.confirmDialog.showConfirm(this.$t("msg"));
//                     this.DXG_GridData(obj);    
//                 break;
//                 case'R':
//                     this.DXG_GridData(obj);    
//                 break;
//             }
                
//         },
//         OnAddNew (obj)
//         {
//             //debugger
//             switch(obj)
//             { 
//                 case 'R':
//                     this.$refs.grid_right.instance.clearSelection();
//                     this.$refs.dlg_employee.dialogIsShow = true; 
//                     this.$refs.dlg_employee.p_trtype_pk = !this.key_gridleft?0:this.key_gridleft;  
//                     //this.$refs.grid_right.instance.addRow()
//                 break; 
//             } 
//         },
//         OnDelete_pop(obj)
//         {    
                
//              switch(obj)
//             {
                
//                 case 'R':
//                    this.dlg_warning =this.Selected_gridright.length==0?true:false;
//                     if(!this.dlg_warning)
//                     {
//                         this.$refs.dlg_DeleteD.showConfirm(this.$t("do_you_want_to_delete"), "warning"); 
//                     }
//                 break; 
//             } 
                
//         },
//         OnDelete (obj)
//         {
//             switch(obj)
//             { 
//                 case 'R':
//                     if(!this.Selected_gridright.length) 
//                         {
//                             this.dxg_gridright.forEach((item, index) => 
//                             {
//                                 if(item._rowstatus === "D") 
//                                 {
//                                     item._rowstatus = "" 
//                                 }
//                             })
//                         } else 
//                         {
//                             for (let i = 0; i < this.dxg_gridright.length; i++) 
//                             {
//                                 const pk_detail = this.dxg_gridright[i]

//                                 for (let j = 0; j < this.Selected_gridright.length; j++) 
//                                 {
//                                     const item = this.Selected_gridright[j].TAC_ABTRTYPEU_PK
//                                     if(item === pk_detail.TAC_ABTRTYPEU_PK) 
//                                     {
//                                         if(pk_detail._rowstatus !== "D") 
//                                         {
//                                             pk_detail._rowstatus = "D" 
//                                         } else 
//                                         {
//                                             pk_detail._rowstatus = "" 
//                                         }
//                                     }
//                                 }
//                             }
//                         } 
//                     this.OnSave('R'); 
//                 break; 
//             } 
                
//         },
//         async OnSave(obj)
//         {       
//             var param ;
//             switch(obj)
//             {   
                    
//                 case "R":
//                             this.$refs.grid_right.instance.saveEditData() 
//                             //console.log(this.dxg_gridright);
//                             const dataIsModifiedR = this.dxg_gridright.some(x => x._rowstatus !== "")
//                             this.param =[this.key_gridleft];
//                             if(dataIsModifiedR) 
//                             {
//                                 const dso = 
//                                 {
//                                     type: 'grid',
//                                     selpro: 'AC_SEL_6015070_2',
//                                     updpro: 'AC_UPD_6015070_1',
//                                     para: this.param,
//                                     elname: [ '_rowstatus', 'TAC_ABTRTYPEU_PK', 'USER_ID', 'TCO_BSUSER_PK', 'TAC_ABTRTYPE_PK' ],
//                                     data: this.dxg_gridright
//                                 }
//                                 this.dxg_gridright = await this._dsoCall(dso, 'update', true)
//                             }
//                 break;
//             }  
//         } 
        } 
    };
/*==================================================================== END export default  ========================================================================================*/ 
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
 
