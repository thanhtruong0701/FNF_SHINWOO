<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
    <v-container fluid class="pa-0" v-resize="onResize"> 
        <v-row no-gutters>
            <v-col cols="5">
                <v-card>
                    <v-row>
                        <v-col cols="6" class="pl-10"> 
                            <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="cbo_company" item-value="PK" item-text="TEXT"/>
                           <!-- <v-select dense cache-items  hide-details  outlined item-value="PK" item-text="TEXT" :label="$t('company')" 
                           :items="cbo_company"  v-model="selectedCompany" v-on:change="getTransList" ></v-select> -->
                        </v-col>
                        <v-col cols="6" class="pl-5 pr-10"> 
                            <BaseSelect outlined :label="$t('trans_group')" v-model="Sel_tran_group" :lstData="cbo_tran_grp" item-value="CODE" item-text="NAME"/>
                           <!-- <v-select dense cache-items  hide-details  outlined item-value="CODE" item-text="NAME" :label="$t('trans_group')" 
                           :items="cbo_tran_grp"  v-model="Sel_tran_group"  ></v-select> -->
                        </v-col>  
                    </v-row> 
                    <v-row>
                        <v-col cols="6" class="pl-10"> 
                            <BaseInput outlined :label="$t('acc_grp_code')" v-model="txt_acgrp_code" @keyPressEnter="onClickButton('btnOnSearchL')" />
                            <!-- <v-text-field clearable dense hide-details outlined :label="$t('acc_grp_code')" v-model="txt_acgrp_code" @keypress.enter="OnSearch ('L')"></v-text-field>  -->
                        </v-col>
                        <v-col cols="6" class="pl-5 pr-10"> 
                            <BaseInput outlined :label="$t('acc_grp_nm')" v-model="txt_acgrp_name" @keyPressEnter="onClickButton('btnOnSearchL')" />
                            <!-- <v-text-field clearable dense hide-details outlined :label="$t('acc_grp_nm')" v-model="txt_acgrp_name" @keypress.enter="OnSearch ('L')"></v-text-field>  -->
                        </v-col> 
                    </v-row> 
                    <v-row>
                        <v-col cols="12" class="pl-7 pt-3 pb-3 pr-10">
                            <div class="d-flex justify-end">
                                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnOnSearchL')" :disabled="isProcessing" />  
                                <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="false" @onclick="onClickButton('btnAddNewL')"/> 
                                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="false"  @onclick="onClickButton('btnSaveL')"/>                                                                           
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="false"  @onclick="onClickButton('btnDeleteL')"/> 
                            </div>
                        </v-col>
                       <!-- <v-col cols="8" class="pl-5"> </v-col>
                        <v-col cols="4" class=""> 
                                <v-btn icon tile  :color="currentTheme" :disabled="btn_search"  @click="OnSearch('L')">
                                    <v-icon>mdi-magnify</v-icon>
                                </v-btn>
                                <v-btn icon tile color="success"        :disabled="btn_ldisable" @click="OnAddNew('L')" > 
                                <v-icon>mdi-plus-thick</v-icon>
                                </v-btn>
                                <v-btn icon tile color="error"          :disabled="btn_ldisable" @click="OnDelete_pop('L')">
                                <v-icon>mdi-delete</v-icon>
                                </v-btn>
                                <v-btn icon tile :color="currentTheme"  :disabled="btn_ldisable" @click="OnSave('L')">
                                <v-icon>mdi-content-save</v-icon>
                                </v-btn>
                        </v-col> -->
                    </v-row>
                </v-card>
            </v-col>
            <v-col cols="7" class="pl-5" >
                 <v-card>
                     <v-row>
                        <v-col cols="6" class="pl-10"> 
                            <BaseInput outlined :label="$t('code')" v-model="txt_code" @keyPressEnter="onClickButton('btnOnSearchR')" />
                           <!-- <v-text-field clearable dense hide-details outlined :label="$t('code')" v-model="txt_code"  @keypress.enter ="OnSearch ('R')"></v-text-field>  -->
                        </v-col>
                        <v-col cols="6" class="pl-5 pr-10"> 
                            <BaseInput outlined :label="$t('acc_code')" v-model="txt_acc_code" @keyPressEnter="onClickButton('btnOnSearchR')" />
                           <!-- <v-text-field clearable dense hide-details outlined :label="$t('acc_code')" v-model="txt_acc_code"  @keypress.enter="OnSearch ('R')"></v-text-field>  -->
                        </v-col>  
                    </v-row> 
                    <v-row>
                        <v-col cols="6" class="pl-10"> 
                            <BaseInput outlined :label="$t('acc_name')" v-model="txt_acc_name" @keyPressEnter="onClickButton('btnOnSearchR')" />
                            <!-- <v-text-field clearable dense hide-details outlined :label="$t('acc_name')" v-model="txt_acc_name" @keypress.enter="OnSearch ('R')"></v-text-field>  -->
                        </v-col>
                        <v-col cols="6" class="pl-5 pr-10"> 
                            <BaseInput outlined :label="$t('acc_lname')" v-model="txt_acc_name" @keyPressEnter="onClickButton('btnOnSearchR')" />
                            <!-- <v-text-field clearable dense hide-details outlined :label="$t('acc_lname')" v-model="txt_acc_lname" @keypress.enter="OnSearch ('R')"></v-text-field>  -->
                        </v-col> 
                    </v-row> 
                    <v-row>
                       <v-col cols="6" class="pl-10">
                            <BaseInput outlined :label="$t('acc_kcode')" v-model="txt_acc_kname" @keyPressEnter="onClickButton('btnOnSearchR')" />
                            <!-- <v-text-field clearable dense hide-details outlined :label="$t('acc_kcode')" v-model="txt_acc_kname" @keypress.enter="OnSearch ('R')"></v-text-field>  -->
                       </v-col>
                        <v-col cols="6" class="pl-7 pt-3 pb-3 pr-10">
                            <div class="d-flex justify-end"> 
                                <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="this.key_gridleft == undefined && this.key_gridleft == null || isProcessing" @onclick="onClickButton('btnAddNewR')"/> 
                                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="this.key_gridleft == undefined && this.key_gridleft == null || isProcessing"  @onclick="onClickButton('btnSaveR')"/>                                                                           
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="this.key_gridleft == undefined && this.key_gridleft == null || isProcessing"  @onclick="onClickButton('btnDeleteR')"/> 
                            </div>
                        </v-col>
                       <!-- <v-col cols="3" class="pl-15"></v-col>
                       <v-col cols="3" class="pl-10 "> 
                                <v-btn icon tile color="success"        :disabled="btn_rdisable" @click="OnAddNew('R')" > 
                                <v-icon>mdi-plus-thick</v-icon>
                                </v-btn>
                                <v-btn icon tile color="error"          :disabled="btn_rdisable" @click="OnDelete_pop('R')">
                                <v-icon>mdi-delete</v-icon>
                                </v-btn>
                                <v-btn icon tile :color="currentTheme"  :disabled="btn_rdisable" @click="OnSave('R')">
                                <v-icon>mdi-content-save</v-icon>
                                </v-btn>
                        </v-col> -->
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
                                :max_height="this.windowHeight - 320"
                                :header="[
                                    {
                                        dataField: 'AC_GRP',
                                        caption: this.$t('acc_grp_code'),
                                        allowEditing: true
                                    }, 
                                    {
                                        dataField: 'AC_GRPNM',
                                        caption: this.$t('acc_grp_name'),
                                        allowEditing: true
                                    },
                                    {
                                        dataField: 'AC_GRPLNM',
                                        caption: this.$t('acc_grp_lname'),
                                        allowEditing: true
                                    },
                                    {
                                        dataField: 'LOCAL_REMARK',
                                        caption: this.$t('acc_grp_ldescription'),
                                        allowEditing: true,
                                    },
                                    {
                                        dataField: 'REMARK',
                                        caption: this.$t('acc_grp_description'),
                                        allowEditing: true,
                                    },

                                ]" 
                                sel_procedure="AC_SEL_6015040_ACC_GROUP"
                                upd_procedure="AC_UPD_6015040_ACC_GROUP"
                                :filter_paras="[
                                   this.selectedCompany, 
                                   this.Sel_tran_group, 
                                   this.txt_acgrp_code, 
                                   this.txt_acgrp_name
                                ]"
                                :update_paras="[
                                    'PK', 
                                    'TCO_COMPANY_PK', 
                                    'APP_GRP', 
                                    'AC_GRP', 
                                    'AC_GRPNM', 
                                    'AC_GRPLNM', 
                                    'LOCAL_REMARK', 
                                    'REMARK'
                                ]"
                                select_mode="MultipleHideBox"
                                :auto_load="false"
                                @is_process="isProcessing = $event"
                                @cellClick="OnCLICK_gridleft"
                                @onSelectionChanged="OnChanged_gridleft"
                            />
                            <!-- <DxDataGrid 
                                        ref="grid_left"  :data-source="dxg_gridleft"  :height="limitHeight"  
                                         @init-new-row="initNewRowL" @row-inserted="rowInsertedL" @row-updated="rowUpdatedL" 
                                      @selection-changed="OnChanged_gridleft"

                                        @cell-click="OnCLICK_gridleft"
                                       :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" 
                                         column-resizing-mode="widget" :hoverStateEnabled="true" 
                                         
                                        :no-data-text="$t('no_data')"  
                                        :selection="{ mode: 'single' }"  
                                        :show-borders="true" :show-column-lines="true" :show-row-lines="true"
                                          
                            >   
                                 
                                <DxColumn data-field="AC_GRP"  :caption="$t('acc_grp_code')"></DxColumn>
                                <DxColumn data-field="AC_GRPNM" :caption="$t('acc_grp_name')"></DxColumn>
                                <DxColumn data-field="AC_GRPLNM" :caption="$t('acc_grp_lname')"></DxColumn>
                                <DxColumn data-field="LOCAL_REMARK" :caption="$t('acc_grp_ldescription')"></DxColumn>
                                <DxColumn data-field="REMARK" :caption="$t('acc_grp_description')"></DxColumn>
                                 <DxEditing mode="cell" start-edit-action="dblClick"  :allow-updating="true"  />
                                            <DxKeyboardNavigation :edit-on-key-press="true" />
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
                                :max_height="this.windowHeight - 320"
                                :header="[
                                    {
                                        dataField: 'AC_CODE',
                                        caption: this.$t('code'),
                                        allowEditing: true
                                    }, 
                                    {
                                        dataField: 'ACCD',
                                        caption: this.$t('acc_code'),
                                        allowEditing: true
                                    },
                                    {
                                        dataField: 'ACNM',
                                        caption: this.$t('acc_name'),
                                        allowEditing: true
                                    },
                                    {
                                        dataField: 'ACNM_LOCAL',
                                        caption: this.$t('acc_lname'),
                                        allowEditing: true,
                                    },
                                    {
                                        dataField: 'ACNM_KOREAN',
                                        caption: this.$t('acc_kname'),
                                        allowEditing: true,
                                    },
                                    {
                                        dataField: 'AC_CD_LOCAL',
                                        caption: this.$t('ac_code_vas'),
                                        allowEditing: true,
                                    },

                                ]" 
                                sel_procedure="AC_SEL_6015040_ACC_GRP_DTL_S"
                                upd_procedure="AC_UPD_6015040_ACC_GROUP_D"
                                :filter_paras="[
                                    this.key_gridleft, 
                                    this.txt_code, 
                                    this.txt_acc_code, 
                                    this.txt_acc_name, 
                                    this.txt_acc_lname, 
                                    this.txt_acc_kname
                                ]"
                                :update_paras="[
                                    'PK', 
                                    'TAC_ABTRACGRP_PK', 
                                    'AC_CODE', 
                                    'TAC_ABACCTCODE_PK'
                                ]"
                                select_mode="Multiple"
                                :auto_load="false"
                                @is_process="isProcessing = $event"
                                @cellDblClick="openAccountDialog"
                                @onSelectionChanged="OnChanged_gridright"
                            />
                            <!-- <DxDataGrid 
                                        ref="grid_right"  :data-source="dxg_gridright" :height="limitHeight"  
                                            @row-updated="rowUpdatedR" @cell-click="OnCLICK_gridright"
                                        @selection-changed="OnChanged_gridright" :onCellDblClick="openAccountDialog" 
                                         :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" 
                                         column-resizing-mode="widget" :hoverStateEnabled="true" 
                                         
                                        :no-data-text="$t('no_data')"  :selection="{ mode: 'multiple' }"  
                                        :show-borders="true" :show-column-lines="true" :show-row-lines="true" 
                            >    
                                <DxColumn data-field="AC_CODE"          :caption="$t('code')"        :allow-editing="true"> </DxColumn>
                                <DxColumn data-field="ACCD"             :caption="$t('acc_code')"    :allow-editing="false"> </DxColumn>
                                <DxColumn data-field="ACNM"             :caption="$t('acc_name')"    :allow-editing="false"></DxColumn>
                                <DxColumn data-field="ACNM_LOCAL"       :caption="$t('acc_lname')"   :allow-editing="false"> </DxColumn>
                                <DxColumn data-field="ACNM_KOREAN"      :caption="$t('acc_kname')"   :allow-editing="false"> </DxColumn>
                                <DxColumn data-field="AC_CD_LOCAL"      :caption="$t('ac_code_vas')" :allow-editing="false"> </DxColumn>
                                 <DxEditing mode="cell" start-edit-action="dblClick"  :allow-updating="true"  />
                                            <DxKeyboardNavigation :edit-on-key-press="true" />
                                <DxScrolling mode="infinite" />
                            </DxDataGrid>   -->
                        </v-col>
                    </v-row> 
            </v-col>
        </v-row>  
        <account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount"   :multiSelectMode="multiSelectMode" sel_pro="AC_SEL_6015040_ACCD" :group_code="group_code"></account-dialog>
        <alert-dialog ref="alertDialog" ></alert-dialog>  
        <confirm-dialog ref="refConfirmDialog"     @onConfirm="confirmMaster" ></confirm-dialog>
        <confirm-dialog ref="dlg_DeleteM" @onConfirm="OnDelete('L')" ></confirm-dialog>  
        <confirm-dialog ref="dlg_DeleteD" @onConfirm="OnDelete('R')" ></confirm-dialog>  
    </v-container>
</template>
<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>  
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
    import ConfirmDialog    from "@/components/dialog/ConfirmDialog"; 
    import DlgCompany       from "@/components/dialog/CompanyDialog" 
    import AlertDialog      from "@/components/dialog/AlertDialog";
    import AccountDialog    from "@/components/dialog/AccountDialog"; 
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
                AccountDialog
            },
        /*############### data ##########################*/
            data: () => 
            ({ 
                cbo_company         :[],
                selectedCompany     :"",
                cbo_tran_grp        :[],
                Sel_tran_group      :"",
                txt_acgrp_code      :"",
                txt_acgrp_name      :"",
                dxg_gridleft        :[], 
                key_gridleft        :null,//0,
                Selected_gridleft   :[],
                btn_ldisable        :false,
                
                txt_code            :"",
                txt_acc_code        :"",
                txt_acc_name        :"",
                txt_acc_lname       :"",
                txt_acc_kname       :"", 
                Selected_gridright  :[],  
                dxg_gridright       :[],  
                key_gridright       :"",  
                btn_rdisable        :true,
                 
                dlg_warning         :false, 

                __KEY__gridright    :-1,
                multiSelectMode     :true,
                group_code          :0,
               
                
            }),
        /*############### created #######################*/
            created() 
            { 
                 this.getCompanyList();
                 this.selectedCompany = this.user.TCO_COMPANY_PK;
                 this.getTransList();
                 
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
                        this.getTransList();
                    }
            },
        /*############### computed ######################*/
            computed:
            { 
                
                 user() { return this.$store.getters["auth/user"] },
                 limitHeight() { return this.windowHeight - 340 }, 
                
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
                    rowInsertedR(e) 
                    {
                       
                    },
                    OnChanged_gridright(e) 
                    { 
                        this.Selected_gridright = e.selectedRowsData; 
                    }, 
                    OnCLICK_gridright(e)
                    {
                        //console.log(e)
                            this.__KEY__gridright                 = e.rowIndex;
                    },
                      initNewRowL(e) 
                    {
                        e.data._rowstatus = "I"
                    },
                    rowUpdatedL(e) {  
                        if(!e.cancel) 
                        {
                            if(e.data._rowstatus !== "I") 
                            {
                                e.data._rowstatus = 'U'
                            }
                        }
                    },
                    rowInsertedL(e) 
                    {
                        //alert(this.selectedCompany +" - "+this.Sel_tran_group);
                       
                        
                    },
                    OnChanged_gridleft(e) 
                    { 
                        //console.log(e);
                        this.Selected_gridleft = e.selectedRowsData; 
                         
                        
                        /*if(this.Selected_gridleft.length>0)
                        {
                            this.key_gridleft = e.selectedRowsData[0].PK;
                            this.DXG_GridData('R');
                            //this.btn_rdisable = this.key_gridleft > 0 ?false:true; 
                        }*/
                        
                    },
                    OnCLICK_gridleft (e) 
                    {  
                         if (e.rowType == "data")  
                         {
                            this.key_gridleft = e.data.PK;
                            this.$refs.grid_right.loadData();
                            //this.DXG_GridData('R'); 
                         }   
                    },
                    /*#####  Function #######*/
                    mappingAccount(item) 
                    {
                        console.log(item);
                        if(this.actionProcess == "btnAddNewR")
                        {
                        for (let i = 0;i < item.length; i++)
                            {
                            this.$refs.grid_right.addRowStruct({
                                    PK          		: "",
                                    TAC_ABTRACGRP_PK    : this.key_gridleft,
                                    ACCD              	: item[i].AC_CD,
                                    AC_CODE           	: item[i].AC_CD,
                                    ACNM              	: item[i].AC_NM,
                                    ACNM_LOCAL        	: item[i].AC_LNM,
                                    ACNM_KOREAN       	: item[i].AC_KNM,
                                    TAC_ABACCTCODE_PK 	: item[i].PK,
                                    AC_CD_LOCAL       	: "",
                                }); 
                            } 
                        }
                        else{
                            this.$refs.grid_right.setCellSelected("ACCD",   item[0].AC_CD); 
                            this.$refs.grid_right.setCellSelected("AC_CODE", item[0].AC_CD); 
                            this.$refs.grid_right.setCellSelected("ACNM",      item[0].AC_NM); 
                            this.$refs.grid_right.setCellSelected("ACNM_LOCAL", item[0].AC_LNM); 
                            this.$refs.grid_right.setCellSelected("ACNM_KOREAN",  item[0].AC_KNM); 
                        } 
                        //this.txtAccountCode = item.AC_CD;
                        //this.txtAccountName = item.AC_NM;
                        /* for (let i = 0; i < this.dxg_gridright.length; i++) 
                            {
                                const pk_detail = this.dxg_gridright[i] 
                                    if(this.__KEY__gridright == pk_detail.__KEY__) 
                                    {
                                        //console.log(pk_detail);
                                        
                                        break;
                                    } 
                            }*/
        
                        // if (!this.multiSelectMode) 
                        // {
                        //     this.dxg_gridright[this.__KEY__gridright].TAC_ABACCTCODE_PK = item.PK;
                        //     this.dxg_gridright[this.__KEY__gridright].ACCD              = item.AC_CD;
                        //     this.dxg_gridright[this.__KEY__gridright].AC_CODE           = item.AC_CD;
                        //     this.dxg_gridright[this.__KEY__gridright].ACNM              = item.AC_NM;   
                        //     this.dxg_gridright[this.__KEY__gridright].ACNM_LOCAL        = item.AC_LNM;  
                        //     this.dxg_gridright[this.__KEY__gridright].ACNM_KOREAN       = item.AC_KNM; 
                        // }
                        // else
                        // {
                        //          item.forEach((i) => {  

                        //            var  e = {};
                        //             e._rowstatus       = "I";
                        //             e.PK               = "";
                        //             e.TAC_ABTRACGRP_PK = this.key_gridleft;
                        //             e.AC_CODE          = i.AC_CD;
                        //             e.ACCD             = i.AC_CD;
                        //             e.ACNM             = i.AC_NM;
                        //             e.ACNM_LOCAL       = i.AC_LNM;
                        //             e.ACNM_KOREAN      = i.AC_KNM;
                        //             e.TAC_ABACCTCODE_PK= i.PK;
                        //             e.AC_CD_LOCAL      = "";  
                        //             this.dxg_gridright.unshift(e);  
                        //          });
                        //          this.$refs.grid_right.instance.refresh();
                        // }
                    },
                     /*************on Process Confirm Left*******************/
                     onClickButton(action) {

                        this.actionProcess = action;
                        this.actionDialog = true;
                        //console.log(this.active);
                        switch(action)
                        { 
                            case 'btnOnSearchL':
                                this.$refs.grid_left.loadData();
                            break;
                            case 'btnAddNewL':
                                this.$refs.grid_left.reRender();
                                this.$refs.grid_left.addRowStruct({
                                    PK                    : "", 
                                    TCO_COMPANY_PK        : this.selectedCompany,  
                                    APP_GRP               : this.Sel_tran_group,
                                    AC_GRP                : "",      
                                    AC_GRPNM              : "",       
                                    AC_GRPLNM             : "",      
                                    LOCAL_REMARK          : "",  
                                    REMARK                : "", 
                                });
                            break;
                            case 'btnSaveL':
                                 this.$refs.grid_left.saveData();
                            break;
                            case 'btnDeleteL':
                                this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_to_delete"));
                            break;
                             case 'btnOnSearchR':
                                this.$refs.grid_right.loadData();
                            break;
                            case 'btnAddNewR':
                                 if(this.key_gridleft != undefined && this.key_gridleft != "")
                                {
                                    this.group_code = this.key_gridleft;
                                    this.$refs.accountDialog.dialogIsShow = true;  
                                }
                                else{
                                    var MSG_ERR = "Pls_select_data_in_left_to_add_new_mapping!";
                                    this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR );
                                    return;
                                }
                                    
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
                        if (this.actionProcess === 'btnDeleteL') 
                        {
                            
                            this.$refs.grid_left.deleteRows();
                        }
                        if (this.actionProcess === 'btnDeleteR') 
                        {
                            
                            this.$refs.grid_right.deleteRows();
                        }
                    },
                    openAccountDialog(e) 
                    {
                        //alert();
                        //console.log(e);
                        this.group_code = this.key_gridleft;
                        this.$refs.accountDialog.dialogIsShow = true;
                    },
                    async getTransList() 
                    {   
                        const result =  await this._getCommonCode("ACAB0070",this.selectedCompany);  
                        this.cbo_tran_grp = result;
                        this.Sel_tran_group = result[0].CODE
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
                    //  SetBackGround_Row(flag, idx) 
                    //  {
                    //     const element = this.$refs.grid_right.instance.getRowElement(idx)
                    //     if(element) 
                    //     {
                    //         if(flag) 
                    //         {
                    //             // element[0].classList.add('mark-delete')
                    //             element[0].style.background = "#ff5252"
                    //             element[0].style.color = "#fff"
                    //         } else 
                    //         {
                    //             // element[0].classList.remove('mark-delete')
                    //             element[0].style.background = ""
                    //             element[0].style.color = ""
                    //         }
                    //     }
                    // },
                    /*##### select insert update delete ######*/ 
                    // async DXG_GridData(obj)
                    // {
                    //     var sp = "";
                    //     var param = [];
                    //      switch(obj)
                    //     {
                    //         case'L': 
                    //             this.sp = "AC_SEL_6015040_ACC_GROUP";
                    //             this.param =[this.selectedCompany, this.Sel_tran_group, this.txt_acgrp_code, this.txt_acgrp_name];
                    //         break;
                    //         /*case'R':
                    //             this.sp = "AC_SEL_6015040_ACC_GROUP_DL";
                    //             this.param =[this.key_gridleft, this.txt_item_cd, this.txt_item_sub];
                    //         break;*/
                    //         case'R':
                    //             this.sp = "AC_SEL_6015040_ACC_GRP_DTL_S";
                    //             this.param =[this.key_gridleft, this.txt_code, this.txt_acc_code, this.txt_acc_name, this.txt_acc_lname, this.txt_acc_kname];
                    //         break;
                    //     }
                    //     const dso = {
                    //                 type: 'grid', 
                    //                 selpro: this.sp,
                    //                 para: this.param
                    //             }
                    //     obj=='L'?this.dxg_gridleft = await this._dsoCall(dso, 'select', false):this.dxg_gridright = await this._dsoCall(dso, 'select', false) ;
                    // },
                    // OnSearch (obj)
                    // {
                         
                    //     switch(obj)
                    //     {
                    //         case'L':
                    //         //debugger
                    //             //this.$refs.confirmDialog.showConfirm(this.$t("msg"));
                    //             this.DXG_GridData(obj);    
                    //         break;
                    //         case'R':
                    //             this.DXG_GridData(obj);    
                    //         break;
                    //     }
                            
                    // },
                    // OnAddNew (obj)
                    // {var e = {};
                    //     //debugger
                    //     switch(obj)
                    //     {
                    //         case 'L':
                    //            // this.$refs.grid_left.instance.addRow()
                    //             e = {};
                    //             e._rowstatus       = 'I'
                    //             e.PK               = "";
                    //             e.TCO_COMPANY_PK   = this.selectedCompany;
                    //             e.APP_GRP          = this.Sel_tran_group;
                    //             e.AC_GRP           = "";
                    //             e.AC_GRPNM         = "";
                    //             e.AC_GRPLNM        = ""; 
                    //             e.LOCAL_REMARK     = "";
                    //             e.REMARK           = "";
 
                    //             //console.log(this.key_gridleft);
                    //             this.dxg_gridleft.unshift(e); 
                    //             this.$refs.grid_left.instance.refresh() 
                    //         break;
                    //         case 'R':
                    //                 this.openAccountDialog() ;
                    //                /* e = {};
                    //                 e._rowstatus       = "I";
                    //                 e.PK               = "";
                    //                 e.TAC_ABTRACGRP_PK = this.key_gridleft;
                    //                 e.AC_CODE          ="";
                    //                 e.ACCD             ="";
                    //                 e.ACNM             ="";
                    //                 e.ACNM_LOCAL       ="";
                    //                 e.ACNM_KOREAN      ="";
                    //                 e.TAC_ABACCTCODE_PK="";
                    //                 e.AC_CD_LOCAL      ="";  
                    //                 this.dxg_gridright.unshift(e); 
                    //                 this.$refs.grid_right.instance.refresh();*/
                    //         break; 
                    //     } 
                    // },
                    // OnDelete_pop(obj)
                    // {    
                         
                    //      switch(obj)
                    //     {
                    //         case 'L':
                    //             //console.log(this.Selected_gridleft);
                    //             this.dlg_warning =this.Selected_gridleft.length==0?true:false;
                    //            if(!this.dlg_warning)
                    //             {
                    //                 this.$refs.dlg_DeleteM.showConfirm(
                    //                                 this.$t("do_you_want_delete"),
                    //                                 "warning");
                    //             }
                                
                    //         break;
                    //         case 'R':
                    //            this.dlg_warning =this.Selected_gridright.length==0?true:false;
                    //         //  console.log(this.Selected_gridright.length);
                    //             if(!this.dlg_warning)
                    //             {
                    //                 this.$refs.dlg_DeleteD.showConfirm(
                    //                                         this.$t("do_you_want_delete"),
                    //                                         "warning");
                    //              }
                    //             else
                    //             {
                    //             this.$refs.alertDialog.showAlert("warning", "warning", "PLS_CHOOSE_1_ROW_DETAIL_TO_DELETE");
                    //             }
                    //         break; 
                    //     } 
                         
                    // },
                    // OnDelete (obj)
                    // {
                    //     switch(obj) 
                    //     {
                    //         case 'L':
                    //             if(!this.Selected_gridleft.length) 
                    //             {
                    //                 this.dxg_gridleft.forEach((item, index) => 
                    //                 {
                    //                     if(item._rowstatus === "D") 
                    //                     {
                    //                         item._rowstatus = "" 
                    //                     }
                    //                 })
                    //             } else 
                    //             {
                    //                 for (let i = 0; i < this.dxg_gridleft.length; i++) 
                    //                 {
                    //                     const pk_detail = this.dxg_gridleft[i]

                    //                     for (let j = 0; j < this.Selected_gridleft.length; j++) 
                    //                     {
                    //                         const item = this.Selected_gridleft[j].PK
                    //                         if(item === pk_detail.PK) 
                    //                         {
                    //                             if(pk_detail._rowstatus !== "D") 
                    //                             {
                    //                                 pk_detail._rowstatus = "D" 
                    //                             } else 
                    //                             {
                    //                                 pk_detail._rowstatus = "" 
                    //                             }
                    //                         }
                    //                     }
                    //                 }
                    //             } 
                    //             this.key_gridleft = 0;
                    //             this.OnSave('L');  
                    //         break;
                    //         case 'R':
                    //             if(!this.Selected_gridright.length) 
                    //                 {
                    //                     this.dxg_gridright.forEach((item, index) => 
                    //                     {
                    //                         if(item._rowstatus === "D") 
                    //                         {
                    //                             item._rowstatus = "" 
                    //                         }
                    //                     })
                    //                 } else 
                    //                 {
                    //                     for (let i = 0; i < this.dxg_gridright.length; i++) 
                    //                     {
                    //                         const pk_detail = this.dxg_gridright[i]

                    //                         for (let j = 0; j < this.Selected_gridright.length; j++) 
                    //                         {
                    //                             const item = this.Selected_gridright[j].PK
                    //                             if(item === pk_detail.PK) 
                    //                             {
                    //                                 if(pk_detail._rowstatus !== "D") 
                    //                                 {
                    //                                     pk_detail._rowstatus = "D" 
                    //                                 } else 
                    //                                 {
                    //                                     pk_detail._rowstatus = "" 
                    //                                 }
                    //                             }
                    //                         }
                    //                     }
                    //                 } 
                    //             this.OnSave('R'); 
                    //         break; 
                    //     } 
                           
                    // },
                    // async OnSave(obj)
                    // {       
                    //     var param ;
                    //     switch(obj)
                    //     {   
                    //         case "L":
                    //                     this.$refs.grid_left.instance.saveEditData() 
                    //                     //console.log(this.dxg_gridleft);
                    //                     const dataIsModifiedL = this.dxg_gridleft.some(x => x._rowstatus !== "")
                    //                     this.param =[this.selectedCompany, this.Sel_tran_group, this.txt_acgrp_code, this.txt_acgrp_name];
                    //                     if(dataIsModifiedL) 
                    //                     {
                    //                         const dso = 
                    //                         {
                    //                             type: 'grid',
                    //                             selpro: 'AC_SEL_6015040_ACC_GROUP',
                    //                             updpro: 'AC_UPD_6015040_ACC_GROUP',
                    //                             para: this.param,
                    //                             elname: [ '_rowstatus', 'PK', 'TCO_COMPANY_PK', 'APP_GRP', 'AC_GRP', 'AC_GRPNM', 'AC_GRPLNM', 'LOCAL_REMARK', 'REMARK' ],
                    //                             data: this.dxg_gridleft
                    //                         }
                    //                         this.dxg_gridleft = await this._dsoCall(dso, 'update', true)
                    //                     }
                    //         break;
                    //         case "R":
                    //                     this.$refs.grid_right.instance.saveEditData() 
                    //                     const dataIsModifiedR = this.dxg_gridright.some(x => x._rowstatus !== "")
                    //                     this.param =[this.key_gridleft, this.txt_code, this.txt_acc_code, this.txt_acc_name, this.txt_acc_lname, this.txt_acc_kname];
                    //                     if(dataIsModifiedR) 
                    //                     {
                    //                         const dso = 
                    //                         {
                    //                             type: 'grid',
                    //                             selpro: 'AC_SEL_6015040_ACC_GRP_DTL_S',
                    //                             updpro: 'AC_UPD_6015040_ACC_GROUP_D',
                    //                             para: this.param,
                    //                             elname: [ '_rowstatus', 'PK', 'TAC_ABTRACGRP_PK', 'AC_CODE', 'TAC_ABACCTCODE_PK' ],
                    //                             data: this.dxg_gridright
                    //                         }
                    //                         this.dxg_gridright = await this._dsoCall(dso, 'update', true)
                    //                     }
                    //         break;
                    //     }
                        
                            
                    // } 
            } 
    };
/*==================================================================== END export default  ========================================================================================*/ 
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
 
