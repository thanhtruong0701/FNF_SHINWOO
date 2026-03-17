<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
    <v-container fluid class="pa-0" v-resize="onResize"> 
        <v-row no-gutters>
            <v-col cols="5">
                <v-card>
                    <v-row>
                        <v-col cols="9" class="pl-10"> 
                            <BaseInput outlined :label="$t('item_name')" v-model="txt_item_name" @keyPressEnter="OnSearch('L')" />
                            <!-- <v-text-field clearable dense hide-details outlined :label="$t('item_name')" v-model="txt_item_name" @keypress.enter="OnSearch('L')"></v-text-field>  -->
                        </v-col>
                        <v-col cols="2" class="text-right"> 
                            <div class="d-flex justify-end">
                                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="OnSearch('L')" :disabled="isProcessing" />  
                            </div>
                            <!-- <v-btn icon tile  :color="currentTheme" :disabled="btn_search"  @click="OnSearch('L')">
                                <v-icon>mdi-magnify</v-icon>
                                </v-btn> -->
                        </v-col> 
                    </v-row> 
                </v-card>
            </v-col>
            <v-col cols="7" class="pl-5" >
                 <v-card>
                    <v-row>
                        <v-col cols="3" class="pl-5"> 
                            <BaseInput outlined :label="$t('item_code')" v-model="txt_item_name" @keyPressEnter="OnSearch('R')" />
                            <!-- <v-text-field clearable dense hide-details outlined :label="$t('item_code')" v-model="txt_item_cd" @keypress.enter="OnSearch('R')"></v-text-field>  -->
                        </v-col>
                        
                        <v-col cols="5" class="pl-5"> 
                            <BaseInput outlined :label="$t('item_sub')" v-model="txt_item_sub" @keyPressEnter="OnSearch('R')" />
                                <!-- <v-text-field clearable dense hide-details outlined :label="$t('item_sub')" v-model="txt_item_sub" @keypress.enter="OnSearch('R')"></v-text-field>  -->
                        </v-col>  
                        <v-col cols="4" class="pl-5"> 
                            <div class="d-flex justify-end">
                                <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="btn_disable || isProcessing" @onclick="OnAddNew"/> 
                                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btn_disable || isProcessing"  @onclick="OnSave"/>                                                                           
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="btn_disable || isProcessing"  @onclick="OnDelete_pop"/> 
                            </div>
                                <!-- <v-btn icon tile color="success" :disabled="btn_disable" @click="OnAddNew" > 
                                <v-icon>mdi-plus-thick</v-icon>
                                </v-btn>
                                <v-btn icon tile color="error" :disabled="btn_disable" @click="OnDelete_pop">
                                <v-icon>mdi-delete</v-icon>
                                </v-btn>
                                <v-btn icon tile :color="currentTheme" :disabled="btn_disable" @click="OnSave">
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
                            <DxDataGrid 
                                        ref="grid_left"  :data-source="dxg_gridleft"  :height="limitHeight" 
                                         @cell-click="OnChanged_gridleft" 
                                       :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" 
                                        column-resizing-mode="widget" :hoverStateEnabled="true"  :no-data-text="$t('no_data')"  
                                        :selection="{ mode: 'single' }" :show-borders="true" :show-column-lines="true" :show-row-lines="true"
                            >   
                                 
                                <DxColumn data-field="ITEM_NM" :caption="$t('item_nm_eng')"></DxColumn>
                                <DxColumn data-field="ITEM_LNM" :caption="$t('item_nm_local')"></DxColumn> 
                                <DxEditing mode="cell" start-edit-action="dblClick"  :allow-updating="false"  />
                                <DxKeyboardNavigation :edit-on-key-press="true" />
                                <DxPaging  v-if="dxg_gridleft.length < 500" :page-size="dxg_gridleft.length" />
                                <DxScrolling v-else mode="infinite" />   >
                            </DxDataGrid>   
                        </v-col>
                    </v-row> 
             </v-col>
            <v-col cols="7" class="pl-5" >
                 <v-row>
                        <v-col cols="12"> 
                            <DxDataGrid 
                                        ref="grid_right"  :data-source="dxg_gridright"   :height="limitHeight"  
                                         @init-new-row="initNewRow"   @row-updated="rowUpdated" 
                                        @selection-changed="OnChanged_gridright" 
                                        :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" 
                                        column-resizing-mode="widget" :hoverStateEnabled="true"  :no-data-text="$t('no_data')"  
                                        :selection="{ mode: 'single' }" :show-borders="true" :show-column-lines="true" :show-row-lines="true"
                            >    
                                <DxColumn data-field="ITEMCODE" :caption="$t('item_code')" :allow-editing="true" width="200"> 
                                </DxColumn>
                                <DxColumn data-field="ITEMCODE_NM" :caption="$t('item_sub_nm')" :allow-editing="true"> 
                                </DxColumn>
                                <DxColumn data-field="ITEMCODE_LNM" :caption="$t('item_sub_lnm')" :allow-editing="true"> 
                                </DxColumn>
                                <DxColumn data-field="ITEMCODE_KNM" :caption="$t('item_sub_knm')" :allow-editing="true"> 
                                </DxColumn>
                                
                                <DxEditing mode="cell" start-edit-action="dblClick"  :allow-updating="true"  />
                                <DxSelection mode="multiple" show-check-boxes-mode="none" />
                                <DxKeyboardNavigation :edit-on-key-press="true" />
                                <DxPaging  v-if="dxg_gridright.length < 500" :page-size="dxg_gridright.length" />
                                <DxScrolling v-else mode="infinite" />   >
                            </DxDataGrid>  
                        </v-col>
                    </v-row> 
            </v-col>
        </v-row>  
        <delete-confirm v-model="dlg_delete" v-if="dlg_delete" @onCloseDialog="dlg_delete = false" @onConfirm="OnDelete"></delete-confirm> 
        <v-dialog id="Warning" max-width="500" v-model="dlg_warning">
            <v-card>
                <v-card-title class="title primary-gradient white--text py-2">{{ $t('pls.select 1 row to delete!') }}</v-card-title>
                <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn text color="primary"  @click="dlg_warning = false">{{ $t('close') }}</v-btn> 
                </v-card-actions>
            </v-card>
        </v-dialog>
        <alert-dialog ref="alertDialog"></alert-dialog>
    </v-container>
</template>
<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>  
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
    import DeleteConfirm from "@/components/dialog/DeleteConfirmDialog"; 
    import AlertDialog from '@/components/dialog/AlertDialog'
    import moment from "moment";
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/  
    export default 
    {
        /*############### DEFAULT #######################*/
            layout: "default",
            middleware: "user",
        /*############### components ####################*/
            components: 
            { 
                DeleteConfirm,
                AlertDialog
            },
        /*############### data ##########################*/
            data: () => 
            ({
                txt_item_name   :"",
                txt_item_cd     :"",
                txt_item_sub    :"",
                dxg_gridleft    :[],
                dxg_gridright   :[], 
                key_gridleft    :[], 
                key_gridright   :[],
                btn_disable     :true,
                btn_search      :false,
                Selected_gridright:[],
                dlg_delete      :false,  
                dlg_warning     :false
            }),
        /*############### created #######################*/
            created() 
            {
                 this.btn_disable = true;
                //console.log(1);
               // alert("sas"); 
            },
        /*############### computed ######################*/
            computed:
            { 
                 user() { return this.$store.getters["auth/user"] },
                 limitHeight() { return this.windowHeight - 200 }    
                
            },
        /*############### mounted #######################*/
            mounted() 
            {   
                // debugger
                //console.log(this.limitHeight);
                //alert(2);
                const seft = this;
                document.addEventListener("paste", function(event) {
                var clipText = event.clipboardData.getData("Text"); 
                seft.PasteRow(event);
                });    
            },
        /*############### methods #######################*/
            methods: 
            {  
                    PasteRow(evt) 
                    {
                        let paras = { _rowstatus: "I", TAC_ABITEM_PK: this.key_gridleft, PK:""   };
                        this.GET_PasteRow(paras, evt);
                    },
                    GET_PasteRow(defaultParas, evt) 
                    {
                        const rows = this._PasteRow(
                            defaultParas,
                             ["ITEMCODE", "ITEMCODE_NM", "ITEMCODE_LNM", "ITEMCODE_KNM" ],
                            evt
                        );
                        //console.log(rows);
                        rows.forEach(e => {
                            this.dxg_gridright.push(e);
                        });
                    },
                    /*###### event grid #######*/   
                    OnChanged_gridright(e) 
                    {
                        //debugger;
                        this.Selected_gridright = e.selectedRowsData;
                        //console.log(e);
                        //this.key_gridright = e.selectedRowsData[0].PK; 
                        //this.btn_disable_D = this.key_gridright > 0 ?false:true;
                        //console.log(data);
                    },
                    OnChanged_gridleft(e) 
                    {
                        //debugger;
                        //console.log(e);
                        if(e.rowIndex > -1)
                        {
                            this.key_gridleft = e.data.PK;
                            this.DXG_GridData('R');
                            this.btn_disable = this.key_gridleft > 0 ?false:true;
                        }
                       
                        //console.log(data);
                    },
                    initNewRow(e) 
                    {r
                        e.data._rowstatus = "I"
                    },
                    rowInserted(e) 
                    {
                        
                    },
                    rowUpdated(e) {  
                        if(!e.cancel) 
                        {
                            if(e.data._rowstatus !== "I") 
                            {
                                e.data._rowstatus = 'U'
                            }
                        }
                    },
                    /*#####  Function #######*/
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
                    OnValid_save()
                    {
                        //console.log(this.dxg_gridright.length)
                        var err_msg ="0";
                        for (var i = 1; i < this.dxg_gridright.length; i++)
                        {   err_msg ="1";
                            //console.log(this.dxg_gridright[i]["ITEMCODE"]);
                            if (this.dxg_gridright[i].ITEMCODE == "") 
                            {
                                this.$refs.alertDialog.showAlert("error", "Error", "PLEAS_CHECK_ITEM_CODE_IS_NOT_NULL");
                                //alert(' Code in row ' + i + ' not null!!!' + '\n' + 'Code ở hàng ' + i + ' không được rỗng!!!');
                                return false;
                            }
                            else 
                            {
                                var data = this.dxg_gridright[i].ITEMCODE;
                                if (data.length > 10) 
                                {
                                    this.$refs.alertDialog.showAlert("error", "Error", "ITEM_CODE_IS_LARGE");
                                    //alert('Data too large for column!!!' + '\n' + 'Dữ liệu quá lớn!!!');
                                    return false;
                                }
                            }
                            err_msg ="2";//console.log('ahihi2: '+err_msg)
                            if (this.dxg_gridright[i].ITEMCODE_NM == "") 
                            {
                                this.$refs.alertDialog.showAlert("error", "Error", "SUB_ITEM_NAME_IS_NOT_NULL");
                                //alert('Sub Item Name in row ' + i + ' not null' + '\n' + ' Sub Item Name không được rỗng!!!');
                                return false;
                            }
                            else 
                            {
                                var data1 = this.dxg_gridright[i].ITEMCODE_NM;
                                if (data1.length > 255) 
                                {
                                    this.$refs.alertDialog.showAlert("error", "Error", "SUB_ITEM_NAME_IS_LARGE");
                                    //alert('Data too large for column' + '\n' + ' Dữ liệu quá lớn!!!');
                                    return false;
                                }
                            }
                            err_msg ="3";//console.log('ahihi3: '+err_msg)
                            if (this.dxg_gridright[i].ITEMCODE_LNM == "")
                            {
                                this.$refs.alertDialog.showAlert("error", "Error", "SUB_ITEM_NAME_LOCAL_IS_NOT_NULL");
                                //alert('Sub Item Name Local in row ' + i + ' not null!!!' + '\n' + ' Sub Item Name Local không được rỗng!!!');
                                return false;
                            }
                            else 
                            {
                                var data2 = this.dxg_gridright[i].ITEMCODE_LNM;
                                if (data2.length > 255) 
                                {
                                    this.$refs.alertDialog.showAlert("error", "Error", "SUB_ITEM_NAME_LOCAL_IS_LARGE");
                                    //alert('Data too large for column' + '\n' + ' Dữ liệu quá lớn');
                                    return false;
                                }
                            }
                        }
                        err_msg ="4";
                            if (!this.Check_Duplicate()) 
                            {
                                return false;
                            }
                        //console.log('ahihi: '+err_msg)
                        return true;
                    },
                    Check_Duplicate() 
                    {
                        for (var i = 1; i < this.dxg_gridright.length - 1; i++) 
                        {
                            for (var j = i + 1; j < this.dxg_gridright.length; j++) 
                            {
                                if (this.dxg_gridright[i].ITEMCODE == this.dxg_gridright[j].ITEMCODE) 
                                {
                                    this.$refs.alertDialog.showAlert("error", "Error", "ITEM_CODE_HAS_DUPLICATED");
                                   // alert('Value of ' + this.dxg_gridright[i].ITEMCODE + ' of Code in row ' + j + ' is duplicated!' + '\n' + ' Giá trị ' + this.dxg_gridright[i].ITEMCODE + ' của hàng ' + j + ' đã tồn tại!');
                                    return false;
                                }
                            }
                        }
                        return true;
                    },
                    async DXG_GridData(obj)
                    {
                        var sp = "";
                        var param = [];
                         switch(obj)
                        {
                            case'L': 
                                this.sp = "AC_SEL_6015030_ITEM_CODE";
                                this.param =[this.txt_item_name];
                            break;
                            case'R':
                                this.sp = "AC_SEL_6015030_DETAIL_ITEMCD";
                                this.param =[this.key_gridleft,this.txt_item_cd,this.txt_item_sub];
                            break;
                        }
                        const dso = {
                                    type: 'grid', 
                                    selpro: this.sp,
                                    para: this.param
                                }
                        obj=='L'?this.dxg_gridleft = await this._dsoCall(dso, 'select', false):this.dxg_gridright = await this._dsoCall(dso, 'select', false) ;
                    },
                    OnSearch (obj)
                    {
                        switch(obj)
                        {
                            case'L':
                                this.DXG_GridData(obj);    
                            break;
                            case'R':
                                this.DXG_GridData(obj);    
                            break;
                        }
                            
                    },
                    OnAddNew ()
                    {
                        //debugger
                       // this.$refs.grid_right.instance.addRow()
                       //e.data.PK            = ''
                       var e ={};
                        e.TAC_ABITEM_PK = this.key_gridleft;
                        e.ITEMCODE      ="";
                        e.ITEMCODE_LNM  ="";
                        e.ITEMCODE_NM   ="";
                        e.ITEMCODE_KNM   ="";
                        e.PK            ="";
                        e._rowstatus    = "I";
                        //console.log(this.key_gridleft);
                        this.dxg_gridright.push(e) 
                        
                    },
                    OnDelete_pop()
                    {   //alert();
                        this.dlg_warning =this.Selected_gridright.length==0?true:false;
                        if(!this.dlg_warning)
                        {
                            this.dlg_delete = true;
                        }
                    },
                    OnDelete ()
                    {
                            if(!this.Selected_gridright.length) 
                            {
                                this.dxg_gridright.forEach((item, index) => 
                                {
                                    if(item._rowstatus === "D") 
                                    {
                                        item._rowstatus = ""
                                        this.SetBackGround_Row(false, index)
                                    }
                                })
                            } else 
                            {
                                for (let i = 0; i < this.dxg_gridright.length; i++) 
                                {
                                    const pk_detail = this.dxg_gridright[i]

                                    for (let j = 0; j < this.Selected_gridright.length; j++) 
                                    {
                                        const item = this.Selected_gridright[j].PK
                                        if(item === pk_detail.PK) 
                                        {
                                            if(pk_detail._rowstatus !== "D") 
                                            {
                                                pk_detail._rowstatus = "D"
                                                this.SetBackGround_Row(true, i)
                                            } else 
                                            {
                                                pk_detail._rowstatus = ""
                                                this.SetBackGround_Row(false, i)
                                            }
                                        }
                                    }
                                }
                            }
                             this.dlg_delete = false;
                             this.OnSave();
                    },
                    async OnSave()
                    { 
                            this.$refs.grid_right.instance.saveEditData().then(async()=>{

                                    if (!this.OnValid_save()) 
                                    {
                                        return;
                                    }

                                    const dataIsModified = this.dxg_gridright.some(x => x._rowstatus !== "")
                                    var param =[this.key_gridleft,this.txt_item_cd,this.txt_item_sub];
                                    if(dataIsModified) 
                                    {
                                        const dso = 
                                        {
                                            type: 'grid',
                                            selpro: 'AC_SEL_6015030_DETAIL_ITEMCD',
                                            updpro: 'AC_UPD_6015030_ITEM_CODE',
                                            para: param,
                                            elname: [ '_rowstatus', 'PK', 'TAC_ABITEM_PK', 'ITEMCODE', 'ITEMCODE_NM', 'ITEMCODE_LNM', 'ITEMCODE_KNM' ],
                                            data: this.dxg_gridright
                                        }
                                        //console.log(this.dxg_gridright);
                                        this.dxg_gridright = await this._dsoCall(dso, 'update', true)
                                    }  
                            })
                            
                    }
            } 
    };
/*==================================================================== END export default  ========================================================================================*/ 
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
 
