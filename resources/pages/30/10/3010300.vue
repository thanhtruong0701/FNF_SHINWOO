<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
    <v-container fluid class="pa-0" v-resize="onResize"> 
        <v-row no-gutters>
            <v-col cols="12">
                <v-card>
                    <v-row>
                        <v-col cols="2" class="pl-10"> 
                             <date-picker   :isDisabled="false" :label="$t('req_from_date')" :defaultType="'startOfMonth'" @returnValue="dt_req_from = $event"></date-picker>
                         </v-col>
                        <v-col cols="2" class="pl-10">  
                             <date-picker   :isDisabled="false" :label="$t('req_to_date')" :defaultType="'endOfMonth'" @returnValue="dt_req_to = $event"></date-picker>
                         </v-col>
                        <v-col cols="2" class="pl-10"> 
                           <v-select 
                                    dense cache-items  hide-details  outlined item-value="CODE" item-text="NAME" :label="$t('status')" 
                                    :items="cbo_status"  v-model="selected_Status" 
                           ></v-select>
                        </v-col>
                        <v-col cols="2" class="pl-10">  
                           <v-select 
                                    dense cache-items  hide-details  item-value="CODE" item-text="NAME" :label="$t('type')" 
                                    :items="[{CODE:'1', NAME: $t('title')},{CODE:'2', NAME: $t('pr no')},{CODE:'3', NAME: $t('req person')},{CODE:'4', NAME: $t('trans amt')}]"  v-model="selected_type"
                                 ></v-select>
                        </v-col>  
                        <v-col cols="2" class="pl-10"> 
                            <v-text-field 
                                    clearable dense hide-details outlined :label="$t('title')" v-model="txt_search" @keypress.enter="OnSearch ('T')"
                                     
                            ></v-text-field> 
                        </v-col> 
                        <v-col cols="2" class=" "> 
                                <v-btn icon tile color="success"        :disabled="false" @click="OnSearch ('T')" > 
                                    <v-icon>mdi-magnify</v-icon>
                                </v-btn> 
                        </v-col>
                    </v-row> 
                </v-card>
                    <v-row>
                         <v-col cols="12"> 
                            <DxDataGrid 
                                        ref="grid_top"  :data-source="dxg_gridtop"  :height="limitHeightt"  
                                         @init-new-row="initNewRowL" @row-inserted="rowInsertedL" @row-updated="rowUpdatedL" 
                                     @cell-click="OnChanged_gridtop"
                                       :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" 
                                         column-resizing-mode="widget" :hoverStateEnabled="true" 
                                         
                                        :no-data-text="$t('no_data')"  
                                        :selection="{ mode: 'single' }"  
                                        :show-borders="true" :show-column-lines="true" :show-row-lines="true"
                                          
                            >    
                                <DxColumn data-field="HGTRH "           :caption="$t('seq_pa')"      ></DxColumn>
                                <DxColumn data-field="TITLE"            :caption="$t('title')"       ></DxColumn>
                                <DxColumn data-field="REQUESTPERSON"    :caption="$t('req_person')"  ></DxColumn>
                                <DxColumn data-field="APPROVEBYZERO"    :caption="$t('first_ap')"    ></DxColumn>
                                <DxColumn data-field="APPROVEBYFIRST"   :caption="$t('second_ap')"   ></DxColumn>
                                <DxColumn data-field="APPROVEBYVSECOND" :caption="$t('third_ap')"    ></DxColumn>
                                <DxColumn data-field="REQUESTDATE"      :caption="$t('req_date')"    ></DxColumn>
                                <DxColumn data-field="SATUS"            :caption="$t('status')"      ></DxColumn>
                                <DxColumn data-field="PR_NO"            :caption="$t('pr_no')"       ></DxColumn>
                                <DxColumn data-field="TERMPAYDATE"      :caption="$t('paid_date')"   ></DxColumn>
                                <DxColumn data-field="TRANAMT"          :caption="$t('tran_amt')"    ></DxColumn>
                                <DxColumn data-field="BOOKAMT"          :caption="$t('book_amt')"    ></DxColumn>
                                <DxEditing mode="cell"  start-edit-action="dblClick" :allow-updating="false" />
                                <DxScrolling mode="infinite" />
                            </DxDataGrid>  
                        </v-col>
                    </v-row>  
            </v-col>
        </v-row> 
        <v-row no-gutters> 
            <v-col cols="12"  >
                <v-form lazy-validation ref="entryForm" v-model="formIsValid">
                    <v-card>
                        <v-row>
                            <v-col cols="2" class="pl-10"> 
                            <date-picker :defaultType="''"   :isDisabled="idReqDt" :label="$t('req_date')" :inputValue="crt_data.IDREQDT"></date-picker>
                            </v-col>
                            <v-col cols="2" class="pl-10"> 
                            <date-picker :defaultType="''"   :isDisabled="idtermOfPaymentDt" :label="$t('term_date')" :inputValue="crt_data.IDTERMOFPAYMENTDT"></date-picker>
                            </v-col>  
                            <v-col cols="2" class="pl-10"> 
                            <date-picker :defaultType="''"   :isDisabled="idConfirmDtAP" :label="$t('ap_date')" :inputValue="crt_data.IDCONFIRMDTAP"></date-picker>
                            </v-col>  
                            <v-col cols="2" class="pl-10"> 
                            <date-picker :defaultType="''"   :isDisabled="idFirstAPDT" :label="$t('first_date')" :inputValue="crt_data.IDFIRSTAPDT"></date-picker>
                            </v-col>  
                            <v-col cols="2" class="pl-10"> 
                            <date-picker :defaultType="''"   :isDisabled="idSecondAPDT" :label="$t('second_date')" :inputValue="crt_data.IDSECONDAPDT"></date-picker>
                            </v-col>  
                            <v-col cols="2" class="pl-10"> 
                            <date-picker :defaultType="''"   :isDisabled="idContactDT" :label="$t('contact_date')" :inputValue="crt_data.IDCONTACTDT"></date-picker>
                            </v-col>  
                        </v-row>  
                        <v-row>
                            <v-col cols="2" class="pl-10"> 
                            <date-picker :defaultType="''"   :isDisabled="idCReqDatePR" :label="$t('req_pr_date')" :inputValue="crt_data.IDCREQDATEPR"></date-picker>
                            </v-col>
                            <v-col cols="2" class="pl-10"> 
                            <date-picker :defaultType="''"   :isDisabled="idConfirmDtPR" :label="$t('pr_date')" :inputValue="crt_data.IDCONFIRMDTPR"></date-picker>
                            </v-col>  
                            <v-col cols="2" class="pl-10"> 
                            <date-picker :defaultType="''"   :isDisabled="idFinalPRDT" :label="$t('final_date')" :inputValue="crt_data.IDFINALPRDT"></date-picker>
                            </v-col>  
                            <v-col cols="2" class="pl-10"> 
                            <date-picker :defaultType="''"   :isDisabled="idConfirmPaidDT" :label="$t('paid_date')" :inputValue="crt_data.IDCONFIRMPAIDDT"></date-picker>
                            </v-col>  
                            <v-col cols="2" class="pl-10"> 
                            <date-picker :defaultType="''"   :isDisabled="idTranDt" :label="$t('trans_date')" :inputValue="crt_data.IDTRANDT"></date-picker>
                            </v-col>  
                            <v-col cols="2" class="pl-10"> 
                            <date-picker :defaultType="''"   :isDisabled="idTranDt1" :label="$t('confirm_date')" :inputValue="crt_data.IDTRANDT1"></date-picker>
                            </v-col> 
                        </v-row>
                        <v-row>
                            <v-col cols="3" class="pl-10"> 
                            <v-text-field clearable dense hide-details outlined :label="$t('pr_no')" v-model="crt_data.TXTPRNO"  ></v-text-field> 
                            </v-col>
                            <v-col cols="3" class="pl-10"> 
                            <v-text-field clearable dense hide-details outlined :label="$t('slip_pr')" v-model="crt_data.TXTSLIPPR"   ></v-text-field> 
                            </v-col>  
                            <v-col cols="3" class="pl-10"> 
                            <v-text-field clearable dense hide-details outlined :label="$t('status')" v-model="crt_data.TXTSTATUS"   ></v-text-field> 
                            </v-col> 
                            <v-col cols="3" class="pl-10"> 
                                    <v-btn icon tile color="success"        :disabled="btn_save" @click="onSave()" > 
                                        <v-icon>mdi-content-save</v-icon>
                                    </v-btn> 
                                    <v-btn icon tile color="error"        :disabled="btn_delete" @click="OnDelete()" > 
                                        <v-icon>mdi-delete</v-icon>
                                    </v-btn> 
                            </v-col> 
                        </v-row>
                    </v-card> 
                </v-form>
                     <v-row>
                        <v-col cols="12"> 
                            <DxDataGrid 
                                        ref="grid_bottom"  :data-source="dxg_gridbottom" :height="limitHeightb"  
                                        @init-new-row="initNewRowR" @row-inserted="rowInsertedR" @row-updated="rowUpdatedR" 
                                         
                                         :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" 
                                         column-resizing-mode="widget" :hoverStateEnabled="true" 
                                         
                                        :no-data-text="$t('no_data')"  :selection="{ mode: 'single' }"  
                                        :show-borders="true" :show-column-lines="true" :show-row-lines="true" 
                            >    
                                <DxColumn data-field="AC_NM"                :caption="$t('ac_nm')"        :allow-editing="true"> </DxColumn>
                                <DxColumn data-field="BUDGET_LNM"           :caption="$t('budget_lnm')"    :allow-editing="false"> </DxColumn>
                                <DxColumn data-field="REQ_CCY"              :caption="$t('req_ccy')"    :allow-editing="false"></DxColumn>
                                <DxColumn data-field="TR_AMT"               :caption="$t('tr_amt')"   :allow-editing="false"> </DxColumn>
                                <DxColumn data-field="BK_AMT"               :caption="$t('bk_amt')"   :allow-editing="false"> </DxColumn>
                                <DxColumn data-field="PARTNER_NAME"         :caption="$t('partner_name')" :allow-editing="false"> </DxColumn>
                                <DxColumn data-field="BUDGET_FORMULA_AMT"   :caption="$t('budget_formula_amt')" :allow-editing="false"> </DxColumn>
                                <DxColumn data-field="THIS_YEAR_BUDGET_AMT" :caption="$t('this_year_budget_amt')" :allow-editing="false"> </DxColumn>
                                <DxColumn data-field="CURRENT_BUDGET"       :caption="$t('current_budget')" :allow-editing="false"> </DxColumn>
                                <DxColumn data-field="PAID_AMT"             :caption="$t('paid_amt')" :allow-editing="false"> </DxColumn>
                                <DxColumn data-field="BALANCE_AMT"          :caption="$t('balance_amt')" :allow-editing="false"> </DxColumn>
                                <DxColumn data-field="EX_RATE"              :caption="$t('ex_rate')" :allow-editing="false"> </DxColumn>
                                <DxColumn data-field="BOOK_RATE"            :caption="$t('book_rate')" :allow-editing="false"> </DxColumn>
                                <DxEditing mode="cell"  start-edit-action="dblClick" :allow-updating="true" />
                                <DxScrolling mode="infinite" />
                            </DxDataGrid>  
                        </v-col>
                    </v-row> 
            </v-col> 
        </v-row>  
        <alert-dialog ref="alertDialog" ></alert-dialog>   
        <confirm-dialog ref="dlg_DeleteD" @onConfirm="OnDelete('B')" ></confirm-dialog>  
    </v-container>
</template>
<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>  
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
    import ConfirmDialog    from "@/components/dialog/ConfirmDialog";  
    import AlertDialog      from "@/components/dialog/AlertDialog";  
    import DatePicker from '@/components/control/DatePicker';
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
                DatePicker
            },
        /*############### data ##########################*/
            data: () => 
            ({ 
                cbo_status         :[],
                selected_Status    :"",
                cbo_type           :[],
                selected_type      :"1",
                txt_search         :"", 
                dxg_gridtop        :[], 
                key_gridtop        :0,
                Selected_gridtop   :[],
                btn_delete          :true,
                 
                Selected_gridbottom :[],  
                dxg_gridbottom      :[],  
                key_gridbottom      :"",  
                btn_save            :true,
                 
                dlg_warning         :false, 

                __KEY__gridbottom   :"",
               TCO_COMPANY_PK       :0,
               txt_pr_no            :"",
               txt_search           :"",
               txt_status           :"",
               txt_slip_pr          :"",
               formIsValid          : undefined,
               crt_param            :[],
               crt_data             :null,

               idReqDt              :false,
               idContactDT          :false,
               idConfirmDtAP        :false,
               idFirstAPDT          :false,
               idSecondAPDT         :false,
               idCReqDatePR         :false,
               idtermOfPaymentDt    :false,
               idTranDt             :false,
               idTranDt1            :false,
               idConfirmDtPR        :false,
               idFinalPRDT          :false,
               idConfirmPaidDT      :false
            
            }),
        /*############### created #######################*/
            created() 
            { 
                //this.getTypeList();
                this.selected_type ="1";
                this.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
                this.getStatusList(); 
                this.crt_param = [  "TXTPK","IDREQDT","IDTERMOFPAYMENTDT","IDCONFIRMDTAP","IDFIRSTAPDT","IDSECONDAPDT",
                                    "IDCONTACTDT","IDCREQDATEPR","IDCONFIRMDTPR","IDFINALPRDT","IDCONFIRMPAIDDT","IDTRANDT","IDTRANDT1",
                                    "TXTCHECKSTATUS","TXTSTATUS","TXTREQDATE","TXTCONTRACTDT","TXTCONFIRMAP","TXTFIRST","TXTSECOND","TXTREQPR",
                                    "TXTPRCONFIRM","TXTFINALDT","TXTCONFIRMPAIDDT","TXTPRNO","TXTPRNOYN","TXTSLIPPR"
                                  ];

                this.crt_data = this._initArray(this.crt_param);
            },
        /*############### watch ######################*/
             watch:
            {
                     
            },
        /*############### computed ######################*/
            computed:
            {  
                 user() { return this.$store.getters["auth/user"] },
                 limitHeightt() { return ((this.windowHeight - 340) / 5)*2}, 
                 limitHeightb() { return ((this.windowHeight - 200) / 5)*2},  
            },
        /*############### mounted #######################*/
            mounted() 
            {    
                //console.log(this.crt_data);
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
                        //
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
                        //alert(this.selected_Status +" - "+this.selected_type); 
                    },
                    OnChanged_gridtop(e) 
                    { 
                        //console.log(e);
                        this.Selected_gridtop = e.rowIndex; 
                         
                        
                        if(this.Selected_gridtop>-1)
                        {
                            this.key_gridtop = e.data.PK;
                            this.DXG_GridData('B'); 
                        }
                        
                    }, 
                    async getTypeList() 
                    {   
                        const result =  await this._getCommonCode("ACBG0011",this.TCO_COMPANY_PK);  
                        this.cbo_type = result;
                        if(result.length>0)
                        {
                            this.selected_type = result[0].CODE
                        }
                    },
                    async getStatusList() 
                    {
                        const result =  await this._getCommonCode("LGPUPR04",this.TCO_COMPANY_PK);  
                        this.cbo_status = result;
                        if(result.length>0)
                        {
                            this.selected_Status = result[0].CODE 
                        }
                    } ,
                    /*##### select insert update delete ######*/ 
                    async DXG_GridData(obj)
                    {
                        var sp = "";
                        var param = [];
                         switch(obj)
                        {
                            case'T': 
                                this.sp = "LG_SEL_3010300_01";
                                this.param =[this.dt_req_from , this.dt_req_to, this.TCO_COMPANY_PK, this.selected_Status, this.selected_type, this.txt_search];
                            break; 
                            case'B':
                                this.sp = "LG_SEL_3010300_02";
                                this.param =[this.key_gridtop];
                                this.crt_data.TXTPK = this.key_gridtop;
                                this.Search_crtdata()
                            break;
                        }
                        const dso = {
                                    type: 'grid', 
                                    selpro: this.sp,
                                    para: this.param
                                }
                        obj=='T'?this.dxg_gridtop = await this._dsoCall(dso, 'select', false):this.dxg_gridbottom = await this._dsoCall(dso, 'select', false) ;
                    },
                    async Search_crtdata()
                    {
                        const dso = {
                                        type: 'control',
                                        selpro: 'LG_SEL_3010300_03',
                                        para: [this.crt_data.TXTPK, this.TCO_COMPANY_PK]
                                    }

                        const result = await this._dsoCall(dso, 'select', false)
                        if(result) 
                        {
                            this.crt_data = result;
                            this.check_btn(this.crt_data)
                            
                        } 

                    },  
                    check_btn(valid)
                    {
                        if(valid.TXTCHECKSTATUS  =='Y')
                        {
                            this.btn_delete = false;
                            this.btn_save = true; 
                        }else
                        {
                            this.btn_delete = true;
                            this.btn_save = false;
                        }
                        if(valid.TXTREQDATE =='N')
                        { 
                            this.idReqDt = false;
                        }else
                        {
                            this.idReqDt = true;
                        }
                        
                        if(valid.TXTCONTRACTDT =='N')
                        {
                            this.idContactDT = false ;
                        }else
                        {
                            this.idContactDT = true;
                        }
                        
                        if(valid.TXTCONFIRMAP =='N')
                        {
                            this.idConfirmDtAP = false;
                        }else
                        {
                            this.idConfirmDtAP = (true);
                        }
                        
                        if(valid.TXTFIRST =='N')
                        {
                            this.idFirstAPDT=(false);
                        }else
                        {
                            this.idFirstAPDT=(true);
                        }
                        
                        if(valid.TXTSECOND =='N')
                        {
                            this.idSecondAPDT=(false);
                        }else
                        {
                            this.idSecondAPDT=(true);
                        
                        }
                        if(valid.TXTREQPR =='N')
                        {
                            this.idCReqDatePR=(false);
                            this.idtermOfPaymentDt=(false);
                            this.idTranDt=(false);
                            this.idTranDt1=(false);
                        }else
                        {
                            this.idCReqDatePR=(true);
                            this.idtermOfPaymentDt=(true);
                            this.idTranDt=(true);
                            this.idTranDt1=(true);
                        }
                        
                        if(valid.TXTPRCONFIRM =='N')
                        {
                            this.idConfirmDtPR=(false);
                        }else
                        {
                            this.idConfirmDtPR=(true);
                        }
                        
                        if(valid.TXTFINALDT =='N')
                        {
                            this.idFinalPRDT=(false);
                        }else
                        {
                            this.idFinalPRDT=(true);
                        }
                        
                        if(valid.TXTCONFIRMPAIDDT =='N')
                        {
                            this.idConfirmPaidDT=(false);
                        }else
                        {
                            this.idConfirmPaidDT=(true);
                        }
                    },
                    OnSearch (obj)
                    { 
                        this.DXG_GridData(obj);    
                    },  
                    async onSave()
                    {

                        if(this.$refs.entryForm.validate()) 
                        {
                            this.formIsValid = true;

                            /*if(this.crt_data._rowstatus !=='I' && this.crt_data._rowstatus !=='D')
                            {
                                this.crt_data._rowstatus = 'U';
                            }*/
                            this.crt_data._rowstatus = 'U';
                            const dso = 
                                        {
                                            type: 'control',
                                            selpro: 'LG_SEL_3010300_03',
                                            updpro: 'LG_UPD_3010300_01',
                                            para: [this.crt_data.TXTPK, this.TCO_COMPANY_PK],
                                            elname: this.crt_param,
                                            data: this.crt_data
                                        }

                            const result = await this._dsoCall(dso, 'update', true)
                            if(result) 
                            {
                                this.crt_data = result;   
                            } 
                            else 
                            {
                                this.showNotification("danger", $t("error_occurs", 'common'), '');
                            } 
                        }
                        else
                        {
                            this.formIsValid = false;
                        }
                    } ,
                    async OnDelete()
                    { 
                        const dso = {
                                        type: 'process',
                                        updpro: 'LG_UPD_3010300_02',
                                        para: [this.TCO_COMPANY_PK, this.crt_data.TXTPK]
                                    } 
                        const result = await this._dsoCall(dso, 'process', false)
                        if(result) 
                        {
                            const rtn = result[0]; 
                            this.OnSearch ('T');
                            /*this.crt_data.TXTPK = rtn;
                            Search_crtdata()*/
                        } 

                    }
            } 
    };
/*==================================================================== END export default  ========================================================================================*/ 
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
 
