<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
    <v-container fluid class="pa-0" v-resize="onResize"> 
        <v-row no-gutters>
            <v-col cols="12">
                <v-card>
                    <v-row> 
                        <v-col cols="2" class="pl-10" >  
                                <v-checkbox  v-model="chk_user"   color="blue darken-3" true-value="Y" false-value="N"    class='my-0 py-0'>
                                    <template v-slot:label>
                                        <div><strong class="primary--text">{{cbrequestPerson}}</strong></div>
                                        </template>
                                </v-checkbox>
                        </v-col> 
                        <v-col cols="2" class="pl-10">  
                           <v-select 
                                    dense cache-items  hide-details  outlined item-value="CODE" item-text="NAME" :label="$t('type')" 
                                    :items="[{CODE:'0', NAME: $t('to_day')},{CODE:'1', NAME: $t('day')},{CODE:'2', NAME: $t('week')},{CODE:'3', NAME: $t('type_month')}]"  
                                    v-model="selected_dtType"  v-on:change="OnChangeDate"
                           ></v-select>
                        </v-col>
                        <v-col cols="2"  > 
                            <date-control type='years' @returnValue="return_year"></date-control> 
                        </v-col>  
                        <v-col cols="2" class="pl-10"> 
                             <date-picker   :isDisabled="false" :label="$t('from_date')" :defaultType="dt_from_type" :inputValue="dt_from_input" @returnValue="dt_req_from = $event"></date-picker>
                         </v-col>
                        <v-col cols="2" class="pl-10"> 
                             <date-picker   :isDisabled="false" :label="$t('to_date')" :defaultType="dt_to_type" :inputValue="dt_to_input" @returnValue="dt_req_to = $event"></date-picker>
                         </v-col> 
                         <v-col cols="1" class=" "> 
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
                                <DxColumn data-field="TOTAL"                :caption="$t('total')"        ></DxColumn>
                                <DxColumn data-field="BR_WRITING"           :caption="$t('br_writing')"   ></DxColumn>
                                <DxColumn data-field="APPROVE_1"            :caption="$t('approve_1')"    ></DxColumn>
                                <DxColumn data-field="DENY_1"               :caption="$t('deny_1')"       ></DxColumn>
                                <DxColumn data-field="APPROVE_2"            :caption="$t('approve_2')"    ></DxColumn>
                                <DxColumn data-field="DENY_2"               :caption="$t('deny_2')"       ></DxColumn>
                                <DxColumn data-field="APPROVE_3"            :caption="$t('approve_3')"    ></DxColumn>
                                <DxColumn data-field="DENY_3"               :caption="$t('deny_3')"       ></DxColumn>
                                <DxColumn data-field="APPROVE_4"            :caption="$t('approve_4')"    ></DxColumn>
                                <DxColumn data-field="FINAL_DENY"           :caption="$t('final_deny')"   ></DxColumn>
                                <DxColumn data-field="FINAL_APPROVE"        :caption="$t('final_approve')"></DxColumn> 
                                <DxEditing mode="cell"  start-edit-action="Click" :allow-updating="false" />
                                <DxScrolling mode="infinite" />
                            </DxDataGrid>  
                        </v-col>
                    </v-row>  
            </v-col>
        </v-row> 
        <v-row no-gutters> 
            <v-col cols="12"  >
                    <v-card>
                        <v-row>
                            <v-col cols="2" class="pl-10 pr-10"> 
                                 <v-select 
                                    dense cache-items  hide-details  item-value="CODE" item-text="NAME" :label="$t('type')" 
                                    :items="[{CODE:'1', NAME: $t('title')},{CODE:'2', NAME: $t('pr no')},{CODE:'3', NAME: $t('req person')},{CODE:'4', NAME: $t('trans amt')}]"  v-model="selected_title"
                                 ></v-select>
                            </v-col>
                            <v-col cols="2" > 
                                <v-text-field 
                                    clearable dense hide-details :label="$t('search')" v-model="txt_search" @keypress.enter="OnSearch ('B')" 
                                ></v-text-field> 
                            </v-col>  
                            <v-col cols="1"  > 
                                 <v-btn icon tile color="success"        :disabled="false" @click="OnSearch ('T')" > 
                                    <v-icon>mdi-magnify</v-icon>
                                </v-btn> 
                            </v-col>  
                            <v-col cols="1" class="pl-10"> </v-col>
                            <v-col cols="4" class="pl-10"> 
                                <v-btn icon tile color="success"                :disabled="false" @click="ON_WRITE_POP('N')" > 
                                    <v-icon dark >mdi-plus-circle-outline</v-icon>
                                </v-btn>  
                                 <v-btn icon tile color="orange darken-2"       :disabled="false" @click="OnView_POP" > 
                                    <v-icon dark  >mdi-open-in-new</v-icon>  
                                </v-btn> 
                                 <v-btn icon tile color="blue lighten-2"        :disabled="false"   > 
                                    <v-icon dark >mdi-content-copy</v-icon>
                                </v-btn>  
                                 <v-btn icon tile color="success"               :disabled="false"   > 
                                    <v-icon dark >mdi-file-excel</v-icon>
                                </v-btn>  
                                
                            </v-col>  
                        </v-row>  
                    </v-card>  
                     <v-row>
                        <v-col cols="12"> 
                            <DxDataGrid 
                                        ref="grid_bottom"  :data-source="dxg_gridbottom" :height="limitHeightb"  
                                        @init-new-row="initNewRowR" @row-inserted="rowInsertedR" @row-updated="rowUpdatedR" 
                                        @row-dblclick="OnClick_gridbottom" :onRowDblClick="OnDBL_gridbottom"
                                         
                                         :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" 
                                         column-resizing-mode="widget" :hoverStateEnabled="true" 
                                         
                                        :no-data-text="$t('no_data')"  :selection="{ mode: 'single' }"  
                                        :show-borders="true" :show-column-lines="true" :show-row-lines="true" 
                            >     
                                <DxColumn data-field="SEQ"                :caption="$t('seq')"               :allow-editing="true" > </DxColumn>
                                <DxColumn data-field="REQUESTPERSON"      :caption="$t('requestperson')"     :allow-editing="false"> </DxColumn>
                                <DxColumn data-field="REQUESTDATE"        :caption="$t('requestdate')"       :allow-editing="false"> </DxColumn>
                                <DxColumn data-field="TITLE"              :caption="$t('title')"             :allow-editing="false"> </DxColumn>
                                <DxColumn data-field="SATUS"              :caption="$t('status')"             :allow-editing="false"> </DxColumn>
                                <DxColumn data-field="TRANAMT"            :caption="$t('tranamt')"           :allow-editing="false"> </DxColumn>
                                <DxColumn data-field="CHARGER"            :caption="$t('charger')"           :allow-editing="false"> </DxColumn>
                                <DxColumn data-field="REMARK"             :caption="$t('remark')"            :allow-editing="false"> </DxColumn>
                                <DxColumn data-field="DOC_NO"             :caption="$t('doc_no')"            :allow-editing="false"> </DxColumn>
                                <!--<DxColumn data-field="PAID_AMT"           :caption="$t('paid_amt')"          :allow-editing="false"> </DxColumn>
                                <DxColumn data-field="BALANCE_AMT"        :caption="$t('balance_amt')"       :allow-editing="false"> </DxColumn>
                                 <DxColumn data-field="EX_RATE"            :caption="$t('ex_rate')"           :allow-editing="false"> </DxColumn>
                                <DxColumn data-field="BOOK_RATE"          :caption="$t('book_rate')"         :allow-editing="false"> </DxColumn> -->
                                <DxEditing mode="cell"  start-edit-action="dblClick" :allow-updating="true" />
                                <DxScrolling mode="infinite" />
                            </DxDataGrid>  
                        </v-col>
                    </v-row> 
            </v-col> 
        </v-row>  
        <alert-dialog ref="alertDialog" ></alert-dialog>    

        <v-dialog v-model="dlg_View" width="1400"     >  
                <v-card dark class="pl-10 pr-10" color="primary" v-show="card_v_header">
                            <v-row > 
                                <v-col cols="1">  </v-col> 
                                <v-col cols="9" class="align-middle text-center text-info" >
                                    
                                    <h2>
                                        <b>
                                            <v-btn icon color="orange darken-2"   v-show="btn_Star"       > 
                                                <v-icon>mdi-star-outline</v-icon>
                                            </v-btn> 
                                            {{$t('title')}}:
                                        </b> &nbsp; {{V_DATA.TITLE}}
                                    </h2>
                                </v-col>  
                            </v-row>  
                            <v-row> 
                                <v-col cols="1">  </v-col> 
                                <v-col cols="2"><b>{{$t('status')}}:</b> &nbsp; {{V_DATA.STATUS_NM}}</v-col>  
                                <v-col cols="3"><b>{{$t('create_dt')}}:</b> &nbsp; {{V_DATA.REQ_CR_DT_TIME}}</v-col> 
                                <v-col cols="2"><b>{{$t('doc_no')}}:</b> &nbsp; {{V_DATA.DOC_NO}}</v-col>  
                                <v-col cols="4"> 
                                <v-btn color="orange darken-2"             v-show="btn_modify" @click="ON_WRITE_POP('M')" > 
                                    {{$t('modify')}}
                                </v-btn>  
                                <v-btn color="orange darken-2"             v-show="btn_confirm_app" @click="ON_CLICK('APP')" > 
                                    {{$t('approved')}}
                                </v-btn>  
                                 <v-btn color="orange darken-2"            v-show="btn_uncofirm" @click="ON_CLICK('UNSUB')" > 
                                    {{$t('unsubmit')}}
                                </v-btn>  
                                <v-btn tile color="orange darken-2"        v-show="btn_unapp"    @click="ON_CLICK('UNAPP')" > 
                                    {{$t('unapp')}}
                                </v-btn>    
                            </v-col>       
                            </v-row>    
                </v-card> 
                <v-card  class="pl-10 pr-10"  v-show="card_u_header">
                            <v-row > 
                                <v-col cols="1">  </v-col> 
                                <v-col cols="8" class="align-middle text-center text-info" > 
                                    <h1> 
                                        <v-text-field clearable dense hide-details :label="$t('title')" v-model="U_DATA.TITLE" ></v-text-field>
                                    </h1>
                                </v-col>  
                                <v-col cols="1">  </v-col> 
                                <v-col cols="2"> 
                                    <v-btn color="orange darken-2"  @click="ON_SAVE_CRT_POP()"> 
                                        {{$t('save')}}
                                    </v-btn>  
                                    <v-btn color="orange darken-2"  @click="ON_SUBMIT()"> 
                                        {{$t('submit')}}
                                    </v-btn>   
                                </v-col>
                            </v-row>     
                </v-card> 
                <v-card  class="pl-10 pr-10"  v-show="card_v_content">  
                        <v-row>
                            <v-col cols="2"></v-col> 
                            <v-col cols="3"><b>{{$t('req_dt')}}:</b> &nbsp; {{V_DATA.REQ_DT}}</v-col>
                            <v-col cols="3"><b>{{$t('contract_dt')}}:</b> &nbsp; {{V_DATA.CONTRACT_DT}}</v-col>
                        </v-row>
                        <v-row>
                            <v-col cols="2"></v-col> 
                            <v-col cols="3"><b>{{$t('req_person')}}:</b> &nbsp; {{V_DATA.REQ_PERSON}}</v-col>
                            <v-col cols="4"><b>{{$t('req_person_confirm')}}:</b> &nbsp; {{V_DATA.REQ_DT_CONFIRM}}</v-col> 
                        </v-row>
                        <v-row> 
                            <v-col cols="2"></v-col>
                            <v-col cols="3"><b>{{$t('person_app1')}}:</b> &nbsp; {{V_DATA.PERSON_APP1}}</v-col>
                            <v-col cols="4"><b>{{$t('person_app1_dt')}}:</b> &nbsp; {{V_DATA.PERSON_APP1_DT}}</v-col>
                        </v-row>
                        <v-row> 
                            <v-col cols="2"></v-col>
                            <v-col cols="3"><b>{{$t('person_app2')}}:</b> &nbsp; {{V_DATA.PERSON_APP2}}</v-col>
                            <v-col cols="4"><b>{{$t('person_app2_dt')}}:</b> &nbsp; {{V_DATA.PERSON_APP2_DT}}</v-col>
                        </v-row>
                        <v-row> 
                            <v-col cols="2"></v-col>
                            <v-col cols="3"><b>{{$t('person_app3')}}:</b> &nbsp; {{V_DATA.PERSON_APP3}}</v-col>
                            <v-col cols="4"><b>{{$t('person_app3_dt')}}:</b> &nbsp; {{V_DATA.PERSON_APP3_DT}}</v-col>
                        </v-row>
                        <v-row> 
                            <v-col cols="2"></v-col>
                            <v-col cols="3"><b>{{$t('person_app4')}}:</b> &nbsp; {{V_DATA.PERSON_APP4}}</v-col>
                            <v-col cols="4"><b>{{$t('person_app4_dt')}}:</b> &nbsp; {{V_DATA.PERSON_APP4_DT}}</v-col>
                        </v-row>
                        <v-row> 
                            <v-col cols="2"></v-col>
                            <v-col cols="9"><b>{{$t('description')}}:</b> &nbsp; {{V_DATA.DESCRIPTION}}</v-col> 
                            
                        </v-row>
                </v-card>
                <v-card  class="pl-10 pr-10 pt-2"   v-show="card_u_content">  
                        <v-row>
                            <v-col cols="1"></v-col> 
                            <v-col cols="3"><date-picker :defaultType="'today'"   :isDisabled="false" :label="$t('req_date')" @returnValue="U_DATA.REQ_DATE = $event"></date-picker></v-col>
                            <v-col cols="3"><date-picker :defaultType="'today'"   :isDisabled="false" :label="$t('contract_dt')" @returnValue="U_DATA.CONTRACT_DT = $event"></date-picker></v-col>
                            <v-col cols="3" v-show="false">
                                <v-select 
                                    dense cache-items  hide-details  item-value="CODE" item-text="NAME" :label="$t('app_level')" 
                                    :items="cbo_app_level"  v-model="U_DATA.LEVEL_APPROVE" 
                                ></v-select>
                            </v-col>
                        </v-row>  
                        <v-row> 
                            <v-col cols="1"></v-col>
                            <v-col cols="6"><v-text-field   dense :readonly="true" hide-details validate-on-blur background-color="yellow lighten-4"
                                                          :rules="validationRule.require" :label="$t('person_app1')" v-model="U_DATA.PERSON_APP_NM1"  
                                            >
                                                <template v-slot:append>
                                                    <v-tooltip bottom>
                                                        <template v-slot:activator="{ on }">
                                                        <v-icon v-on="on"  :color="currentTheme" @click="openEmployeeDialog('P1')">mdi-window-restore</v-icon>
                                                        </template> 
                                                    </v-tooltip>
                                                    <v-tooltip bottom>
                                                        <template v-slot:activator="{ on }">
                                                        <v-icon v-on="on"  :color="currentTheme" @click="U_DATA.PERSON_APP_PK1 = '', U_DATA.PERSON_APP_NM1 = ''">mdi-eraser</v-icon>
                                                        </template> 
                                                    </v-tooltip>
                                                </template> 
                                            </v-text-field>
                            </v-col>
                            <v-col cols="3">
                                <v-select 
                                    dense cache-items  hide-details  item-value="CODE" item-text="NAME" :label="$t('per1_level')" 
                                    :items="cbo_p1_level"  v-model="U_DATA.PERSON_APP_LV1" 
                                ></v-select>
                            </v-col>
                        </v-row>
                        <v-row> 
                            <v-col cols="1"></v-col>
                            <v-col cols="6"><v-text-field   dense :readonly="true"  hide-details   :label="$t('person_app2')" v-model="U_DATA.PERSON_APP_NM2"  
                                            >
                                                <template v-slot:append>
                                                    <v-tooltip bottom>
                                                        <template v-slot:activator="{ on }">
                                                        <v-icon v-on="on"  :color="currentTheme" @click="openEmployeeDialog('P2')">mdi-window-restore</v-icon>
                                                        </template> 
                                                    </v-tooltip>
                                                    <v-tooltip bottom>
                                                        <template v-slot:activator="{ on }">
                                                        <v-icon v-on="on"  :color="currentTheme" @click="U_DATA.PERSON_APP_PK2 = '', U_DATA.PERSON_APP_NM2 = ''">mdi-eraser</v-icon>
                                                        </template> 
                                                    </v-tooltip>
                                                </template> 
                                            </v-text-field>
                            </v-col>
                            <v-col cols="3">
                                <v-select 
                                    dense cache-items  hide-details  item-value="CODE" item-text="NAME" :label="$t('per2_level')" 
                                    :items="cbo_p2_level"  v-model="U_DATA.PERSON_APP_LV2" 
                                ></v-select>
                            </v-col>
                        </v-row>
                        <v-row> 
                            <v-col cols="1"></v-col>
                            <v-col cols="6"><v-text-field   dense :readonly="true"  hide-details   :label="$t('person_app3')" v-model="U_DATA.PERSON_APP_NM3"  
                                            >
                                                <template v-slot:append>
                                                    <v-tooltip bottom>
                                                        <template v-slot:activator="{ on }">
                                                        <v-icon v-on="on"  :color="currentTheme" @click="openEmployeeDialog('P3')">mdi-window-restore</v-icon>
                                                        </template> 
                                                    </v-tooltip>
                                                    <v-tooltip bottom>
                                                        <template v-slot:activator="{ on }">
                                                        <v-icon v-on="on"  :color="currentTheme" @click="U_DATA.PERSON_APP_PK3 = '', U_DATA.PERSON_APP_NM3 = ''">mdi-eraser</v-icon>
                                                        </template> 
                                                    </v-tooltip>
                                                </template> 
                                            </v-text-field>
                            </v-col>
                            <v-col cols="3">
                                <v-select 
                                    dense cache-items  hide-details  item-value="CODE" item-text="NAME" :label="$t('per3_level')" 
                                    :items="cbo_p3_level"  v-model="U_DATA.PERSON_APP_LV3" 
                                ></v-select>
                            </v-col>
                        </v-row>
                        <v-row> 
                            <v-col cols="1"></v-col>
                            <v-col cols="6"><v-text-field dense :readonly="true"  hide-details   :label="$t('person_app4')" v-model="U_DATA.PERSON_APP_NM4"  
                                            >
                                                <template v-slot:append>
                                                    <v-tooltip bottom>
                                                        <template v-slot:activator="{ on }">
                                                        <v-icon v-on="on"  :color="currentTheme" @click="openEmployeeDialog('P4')">mdi-window-restore</v-icon>
                                                        </template> 
                                                    </v-tooltip>
                                                    <v-tooltip bottom>
                                                        <template v-slot:activator="{ on }">
                                                        <v-icon v-on="on"  :color="currentTheme" @click="U_DATA.PERSON_APP_PK4 = '', U_DATA.PERSON_APP_NM4 = ''">mdi-eraser</v-icon>
                                                        </template> 
                                                    </v-tooltip>
                                                </template> 
                                            </v-text-field>
                            </v-col>
                            <v-col cols="3">
                                <v-select 
                                    dense cache-items  hide-details  item-value="CODE" item-text="NAME" :label="$t('per4_level')" 
                                    :items="cbo_p4_level"  v-model="U_DATA.PERSON_APP_LV4" 
                                ></v-select>
                            </v-col>
                        </v-row>
                        <v-row> 
                            <v-col cols="1"></v-col>
                            <v-col cols="9">
                                <v-textarea v-model="U_DATA.DESCRIPTION"  :label="$t('description')" rows="3" clearable dense hide-details  />
                            </v-col> 
                            
                        </v-row>
                        <v-row> 
                            <v-col cols="1"></v-col> 
                            <v-col cols="2">
                                <v-select v-show="false" 
                                    dense cache-items  hide-details  item-value="CODE" item-text="NAME" :label="$t('ccy')" 
                                    :items="cbo_ccy"  v-model="cbo_sel_ccy" 
                                ></v-select>
                            </v-col>
                            <v-col cols="2"> 
                                <v-text-field  v-show="false"   dense :readonly="true"  hide-details   :label="$t('trans_rate')" v-model="TRANS_RATE" >  </v-text-field>  
                            </v-col>
                            <v-col cols="2">   
                                <v-text-field  v-show="false"   dense :readonly="true"  hide-details   :label="$t('book_rate')" v-model="BOOKS_RATE" >  </v-text-field>
                            </v-col>
                            <v-col cols="1" class="pl-5">
                                <v-btn icon tile color="primary"       v-show="false"          :disabled="false"  @click="ON_FILL_RATE"  > 
                                    <v-icon dark >mdi-format-color-fill</v-icon>Fill Rate
                                </v-btn>
                            </v-col>
                            <v-col cols="1">
                                <v-btn icon tile color="blue lighten-2"               :disabled="false"  @click="ON_CLICK('ACC')" > 
                                    <v-icon dark >mdi-plus-circle-outline</v-icon> New
                                </v-btn>
                            </v-col>
                            <v-col cols="1">
                                <v-btn icon tile color="error"               :disabled="false"  @click="ON_CLICK('D')" > 
                                    <v-icon dark >mdi-delete</v-icon> Delete
                                </v-btn>
                            </v-col>
                        </v-row>
                </v-card>
                <v-card class="pl-10 pr-10">
                        <v-row> 
                            <v-col cols="12">
                                <DxDataGrid 
                                                ref="grid_pop_detail"  :data-source="dxg_gridpopdetail"  :height="limitHeighttp"    

                                                :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" 
                                                column-resizing-mode="widget" :hoverStateEnabled="true" 
                                                 @cell-click="OnClick_POP_D"
                                                :no-data-text="$t('no_data')"  
                                                :selection="{ mode: 'single' }"  
                                                :show-borders="true" :show-column-lines="true" :show-row-lines="true"
                                                
                                    >   				 
                                        <DxColumn data-field="AC_NM"                :caption="$t('ac_nm')"               ></DxColumn> 
                                        <DxColumn data-field="REQ_CCY"              :caption="$t('req_ccy')"             ></DxColumn>
                                        <DxColumn data-field="TR_AMT"               :caption="$t('tr_amt')"              ></DxColumn>
                                        <DxColumn data-field="BK_AMT"               :caption="$t('bk_amt')"              ></DxColumn> 
                                        <DxColumn data-field="EX_RATE"              :caption="$t('ex_rate')"             ></DxColumn> 
                                        <DxColumn data-field="BOOK_RATE"            :caption="$t('book_rate')"           ></DxColumn> 
                                        <DxEditing mode="cell"  start-edit-action="Click" :allow-updating="false" />
                                        <DxScrolling mode="infinite" />
                                    </DxDataGrid>  
                            </v-col>
                        </v-row> 
                        <v-row v-show="card_u_content"> 
                            <v-col cols="8"></v-col>  
                            <v-col cols="1"> 
                                <v-btn icon tile color="blue lighten-2"               :disabled="false"  @click="OnAddNew_POPI()" > 
                                    <v-icon dark >mdi-plus-circle-outline</v-icon> New
                                </v-btn>
                            </v-col>
                            <v-col cols="1"> 
                                <v-btn icon tile color="error"               :disabled="false"  @click="ON_CLICK('I')" > 
                                    <v-icon dark >mdi-delete</v-icon>Delete
                                </v-btn>
                            </v-col>
                        </v-row>
                        <v-row>  
                            <v-col  cols="12">
                                <DxDataGrid 
                                                ref="grid_pop_item"  :data-source="dxg_gridpopitem"  :height="limitHeightbp"   
                                                :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" 
                                                column-resizing-mode="widget" :hoverStateEnabled="true"  
                                                :no-data-text="$t('no_data')"  
                                                :selection="{ mode: 'single' }"  
                                                :show-borders="true" :show-column-lines="true" :show-row-lines="true"
                                                @cell-click="OnClick_POP_I"  
                                                @init-new-row="initNewRow_POPI"   @row-updated="rowUpdated_POPI" 
                                                
                                    >    
                                        <DxColumn data-field="NUM"                  :caption="$t('num')"           :allow-editing="card_u_content"  ></DxColumn>
                                        <DxColumn data-field="AC_NM"                :caption="$t('ac_nm')"         :allow-editing="false" ></DxColumn>
                                        <DxColumn data-field="ITEM"                 :caption="$t('item')"          :allow-editing="card_u_content"  ></DxColumn>
                                        <DxColumn data-field="STANDARD"             :caption="$t('standard')"      :allow-editing="card_u_content"  ></DxColumn> 
                                        <DxColumn data-field="UNIT"                 :caption="$t('unit')"          :allow-editing="card_u_content"  > 
                                            <DxLookup display-expr="NAME" value-expr="CODE" :data-source="UNIT_TYPE_GRID" />
                                        </DxColumn>
                                        <DxColumn data-field="QTY"                  :caption="$t('qty')"           :allow-editing="card_u_content"  ></DxColumn>
                                        <DxColumn data-field="U_PRICE"              :caption="$t('u_price')"       :allow-editing="card_u_content"  ></DxColumn>
                                        <DxColumn data-field="TRANS_AMT"            :caption="$t('trans_amt')"     :allow-editing="false"  ></DxColumn>
                                        <DxColumn data-field="BOOK_AMT"             :caption="$t('book_amt')"      :allow-editing="false" ></DxColumn> 
                                        <DxColumn data-field="REMARK"               :caption="$t('remark')"        :allow-editing="card_u_content"  ></DxColumn> 
                                         
                                        <DxKeyboardNavigation :edit-on-key-press="true" />
                                        <DxScrolling mode="infinite" />
                                        <DxSelection mode="single" show-check-boxes-mode="none" />
                                        <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="card_u_content" />
                                    </DxDataGrid>  
                            </v-col>
                        </v-row> 
            </v-card>
        </v-dialog>
        <confirm-dialog ref="dlg_unconfirm" @onConfirm="UN_SUBMIT" ></confirm-dialog>
        <confirm-dialog ref="dlg_unapp"     @onConfirm="UN_APP" ></confirm-dialog>
        <confirm-dialog ref="dlg_app"       @onConfirm="ON_APP" ></confirm-dialog>
        <confirm-dialog ref="dlg_deleteD"    @onConfirm="On_Delete_POP('D')" ></confirm-dialog>
        <confirm-dialog ref="dlg_deleteI"    @onConfirm="On_Delete_POP('I')" ></confirm-dialog>
        <dynamic-dialog ref="refEmployeeAdvDialog" :companyPK="user.TCO_COMPANY_PK" :header="dynamicHeader" :codeLabel="codeLabel" 
                        :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure"  
                        :moreParas="moreParas" :autoSearch="autoSearch" @returnData="callBackEmployeeAdvDialog"
        ></dynamic-dialog>
        <account-dialog ref="accountDialog" @returnAccountInfo="On_fill_acc" ></account-dialog>
    </v-container>   
</template>
<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>  
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
    import ConfirmDialog        from "@/components/dialog/ConfirmDialog";  
    import AlertDialog          from "@/components/dialog/AlertDialog";  
    import DatePicker           from '@/components/control/DatePicker';
    import DateControl          from '@/components/control/DateControl';
    import NumberControl        from '@/components/control/NumberControl.vue';
    import DynamicDialog        from "@/components/dialog/DynamicDialog";
    import AccountDialog        from "@/components/dialog/AccountDialog";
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
                DynamicDialog,
                AccountDialog 
            },
        /*############### data ##########################*/
            data: () => 
            ({ 
                TCO_COMPANY_PK      :0,
                cbrequestPerson     :"ahihi", 
                chk_user            :"Y",
                txt_year            :"", 
                txt_search          :"", 
                cbo_title           :[],
                selected_title      :"1",
                cbo_datetype        :[],
                selected_dtType     :"1",
                dt_from_type        :"today",
                dt_to_type          :"today",
                dt_from_input       :"",
                dt_to_input         :"",

                dxg_gridtop         :[], 
                key_gridtop         :0,
                Selected_gridtop    :[], 
                 
                Selected_gridbottom :[],  
                dxg_gridbottom      :[],  
                key_gridbottom      :"",  
                __KEY__gridbottom   :0,  
                Status             :"0",
                dlg_View           :false, 

                V_PARAM            : ["PK","REQ_PERSON","REQ_DT_CONFIRM","STATUS_NM","STATUS_CD","DOC_NO","TITLE","REQ_CR_DT_TIME","REQ_DT","CONTRACT_DT",
                                       "PERSON_APP1","PERSON_APP1_DT","PERSON_APP2","PERSON_APP2_DT","PERSON_APP3","PERSON_APP3_DT","PERSON_APP4","PERSON_APP4_DT",
                                       "DESCRIPTION","BTN_NEW"],
                U_PARAM            :["_rowstatus","PK","TITLE","REQ_DATE","CONTRACT_DT","LEVEL_APPROVE","PERSON_APP_PK1","PERSON_APP_NM1", "PERSON_APP_LV1",
                                        "PERSON_APP_PK2","PERSON_APP_NM2", "PERSON_APP_LV2","PERSON_APP_PK3", "PERSON_APP_NM3","PERSON_APP_LV3",
                                        "PERSON_APP_PK4","PERSON_APP_NM4", "PERSON_APP_LV4","DESCRIPTION","TCO_COMPANY_PK"],
                V_DATA             :null,  
                U_DATA             :null, 

                 dxg_gridpopitem    :[],  
                 dxg_gridpopdetail  :[],  

                 btn_Star           :true, 
                 get_user           :{EMP_ADV_PK:-1 ,CNT_CHK:0},
                 btn_modify         :true,
                 btn_confirm_app    :true,
                 btn_unapp          :true,
                 btn_uncofirm       :true,

                 card_v_content     :true,
                 card_u_content     :false,
                 card_v_header      :true,
                 card_u_header      :false,

                 cbo_app_level      :[],
                 cbo_sel_app_level  :null,

                 cbo_p1_level       :[],
                 cbo_sel_p1_level   :null,
                 cbo_p2_level       :[],
                 cbo_sel_p2_level   :null,
                 cbo_p3_level       :[],
                 cbo_sel_p3_level   :null,
                 cbo_p4_level       :[],
                 cbo_sel_p4_level   :null,

                 cbo_ccy            :[],
                 cbo_sel_ccy        :null, 

                 BOOK_CCY           :"",
                 UNIT_TYPE_GRID     :[],
                 TRANS_RATE         :1,
                 BOOKS_RATE         :1,

                dynamicHeader       : [],
                codeLabel           : "",
                nameLabel           : "",
                dialogTitle         : "",
                procedure           : "", 
                moreParas           : null,
                autoSearch          : false,

                per_seq             :1,
                sel_row_pop_d       :-1,
                sel_row_pop_i       :-1,
                TAC_ABACTCODE_PK_D  :0, 
            }),
        /*############### created #######################*/
            created() 
            {  
                //console.log(this._languages );
                this.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;  
                this.cbrequestPerson = this.user.USER_NAME;
                this.V_DATA = this._initArray(this.V_PARAM);
                this.U_DATA = this._initArray(this.U_PARAM);
                this.U_DATA.TCO_COMPANY_PK = this.TCO_COMPANY_PK;
                this.__KEY__gridbottom = 0;  
            },
        /*############### watch ######################*/
             watch:
            {
                cbo_sel_ccy(val)
                {
                    if(val)
                    {  
                       this.GET_EX_RATE(this.U_DATA.REQ_DATE, val); 
                       this.GET_BOOK_RATE(val, this.BOOK_CCY); 
                    }    
                },
                async "U_DATA.REQ_DATE"(val)
                { 
                    if (val) 
                    {  
                        this.GET_EX_RATE(val, this.cbo_sel_ccy); 
                        this.GET_BOOK_RATE(val, this.BOOK_CCY); 
                    } 
                } 
            },
        /*############### computed ######################*/
            computed:
            {  
                 user() { return this.$store.getters["auth/user"] },
                 limitHeightt() { return ((this.windowHeight - 700) / 5)}, 
                 limitHeightb() { return ((this.windowHeight - 200) / 5)*4},  

                 limitHeighttp() { return ((this.windowHeight - 450) / 4)}, 
                 limitHeightbp() { return ((this.windowHeight - 350) / 4)},
            },
        /*############### mounted #######################*/
            mounted() 
            {    
                //console.log(this.crt_data);
                this.cbrequestPerson = this.user.USER_NAME;
            }, 
        /*############### methods #######################*/
            methods: 
            {  
                    /*###### event grid #######*/  
                    initNewRowR(e) 
                    {
                       //
                    },
                    rowUpdatedR(e)
                    {  
                        //
                    },
                    rowInsertedR(e) 
                    {
                        //
                    }, 
                    initNewRowL(e) 
                    {
                        //
                    },
                    rowUpdatedL(e) 
                    {  
                         //
                    },
                    rowInsertedL(e) 
                    {
                        //
                    },
                    OnChanged_gridtop(e) 
                    { 
                        //console.log(e);
                        var Field_Status = e.column.dataField+"_I" ;
                        this.Status = e.data[Field_Status];
                        this.OnSearch ('B'); 
                        
                    }, 
                    OnClick_gridbottom(e) 
                    {  
                        this.__KEY__gridbottom = e.data.PK; 
                        this.V_DATA.PK = e.data.PK;
                        this.U_DATA.PK = e.data.PK; 
                    },  
                    OnDBL_gridbottom(e) 
                    {  
                        this.__KEY__gridbottom = e.data.PK;
                        this.V_DATA.PK = e.data.PK;
                        this.U_DATA.PK = e.data.PK;
                        this.OnView_POP() 
                    },
                    return_year(val)
                    {
                        this.txt_year = val;
                    },  
                     OnChangeDate()
                    {  
                        
                        if(this.dt_req_to == "")
                        {
                            this.dt_to_input    = this._CurrentDate("");
                        }
                        switch(this.selected_dtType)
                        {
                            case "1": 
                                     this.dt_from_input  = this._CurrentDate(""); 
                                     this.dt_to_input    = this._CurrentDate("");   
                                break;
                            case "1": 
                                     this.dt_from_input  = this.dt_req_to;   
                                break;
                            case "2":  
                                    this.dt_from_input  = this._plusdate(this.dt_req_to,"","w",-1);   
                                break;
                            case "3":
                                    this.dt_from_input  = this._plusdate(this.dt_req_to,"","M",-1);  
                                break;
                        }
                    },
                    /*##### select insert update delete ######*/ 
                    async DXG_GridData(obj)
                    {
                        var sp = "";
                        var param = [];
                         switch(obj)
                        {
                            case'T': 
                                this.sp = "LG_SEL_3010100_STATUS";
                                this.param =[this.txt_year, this.dt_req_from , this.dt_req_to, this.chk_user];
                            break; 
                            case'B':
                                this.sp = "LG_SEL_3010100_01"; 
                                this.param =[this.txt_year, this.dt_req_from , this.dt_req_to, this.chk_user, this.Status, this.selected_title, this.txt_search]; 
                            break;
                        }
                        const dso = {
                                        type: 'grid', 
                                        selpro: this.sp,
                                        para: this.param
                                    }
                        obj=='T'?this.dxg_gridtop = await this._dsoCall(dso, 'select', false):this.dxg_gridbottom = await this._dsoCall(dso, 'select', false) ;
                    }, 
                    OnSearch (obj)
                    { 
                        this.DXG_GridData(obj);    
                    },
                /*================================== POPUP VIEW  ===================================*/ 
                    initNewRow_POPI(e) 
                    {
                        e.data._rowstatus = "I"
                    }, 
                    rowUpdated_POPI(e) {   
                        if(!e.cancel) 
                        {
                            if(e.data._rowstatus !== "I") 
                            {
                                e.data._rowstatus = 'U'
                            }
                            if (this.hasValue(e.data.QTY) || this.hasValue(e.data.U_PRICE)) 
                            {
                                e.data.TRANS_AMT = e.data.QTY * e.data.U_PRICE;
                                e.data.BOOK_AMT  = Math.round((e.data.QTY * e.data.U_PRICE) / e.data.BOOK_RATE);
                            }  
                        }
                    },
                    OnClick_POP_D(e) 
                    {  
                        //console.log(e);
                        this.sel_row_pop_d = e.rowIndex;    
                    }, 
                    OnClick_POP_I(e) 
                    {  
                        //console.log(e);
                        this.sel_row_pop_i = e.rowIndex;    
                        //this.dxg_gridpopitem[this.sel_row_pop_i].BOOK_AMT  = Math.round(Number(this.dxg_gridpopitem[this.sel_row_pop_i].TRANS_AMT)/Number(this.dxg_gridpopitem[this.sel_row_pop_i].BOOK_RATE),2);
                    },  
                    async On_Call_USER()
                    {
                        const dso = {
                                        type: 'control',
                                        selpro: 'LG_SEL_3010100_POP_04',
                                        para: [this.user.THR_ABEMP_PK]
                                    }

                        const result_user = await this._dsoCall(dso, 'select', false);
                        if(result_user) 
                        {
                            this.get_user = {...result_user};
                            this.checkUser();
                        } 
                    },
                    checkUser()
                    {
                            var p_employee = this.get_user.EMP_ADV_PK;
                            var p_app_yn = Number(this.get_user.CNT_CHK); 
                            this.btn_Star = false;
                            if(Number(this.V_DATA.BTN_NEW) <=1)
                            { 
                                this.btn_Star = true;
                            }   

                            this.btn_modify        =false;
                            this.btn_confirm_app   =false;
                            this.btn_unapp         =false;
                            this.btn_uncofirm      =false;

                            if(p_employee!='' && p_app_yn>0)
                            { 
                                   
                                    this.btn_modify        =false;
                                    if(this.V_DATA.STATUS_CD == '2')
                                    { 
                                        this.btn_modify        =false;
                                        this.btn_confirm_app   =true;  
                                        this.btn_uncofirm      =true;
                                    } 
                                    if( this.V_DATA.STATUS_CD == '4' ||   this.V_DATA.STATUS_CD == '6'||  this.V_DATA.STATUS_CD == '8' )
                                    {
                                    
                                        this.btn_confirm_app   =true;
                                        this.btn_unapp=true;
                                    }  
                                    if(this.V_DATA.STATUS_CD == '3'||this.V_DATA.STATUS_CD == '5'||this.V_DATA.STATUS_CD == '7'||this.V_DATA.STATUS_CD == '9')
                                    {
                                        this.btn_modify        =false;
                                    } 
                            }	  
                            if(this.user.USER_NAME == this.V_DATA.REQ_PERSON)
                            { 
                                    
                                    if(this.V_DATA.STATUS_CD == '1')
                                    {
                                         this.btn_modify        =true;
                                         this.btn_uncofirm      =false;
                                    } 
                                    if(this.V_DATA.STATUS_CD == '2')
                                    {
                                        this.btn_modify        =false;
                                        this.btn_uncofirm      =true;
                                    } 
                                    if(this.V_DATA.STATUS_CD == '3' || this.V_DATA.STATUS_CD == '5'|| this.V_DATA.STATUS_CD == '7'|| this.V_DATA.STATUS_CD == '9')
                                    {	 
                                        this.btn_modify        =true;
                                    } 
                                    if(this.V_DATA.STATUS_CD == '10')
                                    { 
                                        this.btn_confirm_app   =false;
                                        this.btn_unapp         =false;
                                    } 
                                    if(this.V_DATA.STATUS_CD == '1'||this.V_DATA.STATUS_CD == '3'||this.V_DATA.STATUS_CD == '5'||this.V_DATA.STATUS_CD == '7'|| this.V_DATA.STATUS_CD == '9')
                                    {
                                        
                                        this.btn_uncofirm      =false;
                                    } 
                                   // btnConnertAp2.childNodes[0].defaultValue = "삭제";
                            }
                            else
                            { 
                                // btnConnertAp2.childNodes[0].defaultValue = "반려";
                            } 
                    },
                    async DXG_GridData_POP(obj, P_PK)
                    {
                        var sp = "";
                        var param = [P_PK];
                         switch(obj)
                        {
                            case'D': 
                                this.sp = "LG_SEL_3010100_POP_02"; 
                                this.param = [P_PK];
                            break; 
                            case'I':
                                this.sp = "LG_SEL_3010100_POP_03";  
                                this.param = [P_PK];
                            break;
                        }
                        const dso = {
                                        type: 'grid', 
                                        selpro: this.sp,
                                        para: this.param
                                    }
                        obj=='D'?this.dxg_gridpopdetail = await this._dsoCall(dso, 'select', false):this.dxg_gridpopitem = await this._dsoCall(dso, 'select', false) ;
                    }, 
                    async CRT_DATA_POP(obj)
                    {
                        var sp = "";
                        var param =[];
                        switch(obj)
                        {
                            case'V': 
                                this.sp = "LG_SEL_3010100_POP_01"; 
                                this.param = [this.V_DATA.PK];
                            break; 
                            case'MN':
                                this.sp = "LG_SEL_3010100_POP_09";  
                                this.param = [this.U_DATA.PK];
                            break;
                        }

                        const dso = {
                                        type: 'control',
                                        selpro: this.sp,
                                        para: this.param
                                    }

                        const result = await this._dsoCall(dso, 'select', false)
                        if(result) 
                        { 
                            switch(obj)
                            {
                                case'V': 
                                    this.V_DATA = {...result}; 
                                    this.On_Call_USER() 
                                break; 
                                case'MN':
                                     this.U_DATA = {...result};  

                                break;
                            }
                            
                            
                        } 

                    },
                    async ON_SUBMIT()
                    {
                         if(Number(this.U_DATA.PK)<=0)
                         {
                             this.$refs.alertDialog.showAlert("warning", "Error", "PLS_SAVE_FIRST");
                             return false;
                         }
                        const dso = {
                                        type: 'control',
                                        selpro: 'LG_SEL_3010100_POP_08',
                                        para: [this.U_DATA.PK]
                                    }

                        const result = await this._dsoCall(dso, 'select', false)
                        //console.log(result)
                        if(result) 
                        {  
                            //this.U_DATA.PK = result[0].PK;  
                            //this.V_DATA.PK = result[0].PK;
                            this.dlg_View = false;  
                            this.OnView_POP();
                        } 

                    }, 
                    async UN_SUBMIT()
                    {
                        
                        const dso = {
                                        type: 'control',
                                        selpro: 'LG_SEL_3010100_POP_05',
                                        para: [this.V_DATA.PK]
                                    }

                        const result = await this._dsoCall(dso, 'select', false)
                        if(result) 
                        {
                            //this.V_DATA.PK = result[0].PK;  
                            //this.U_DATA.PK = result[0].PK;
                            this.OnView_POP();
                        } 

                    }, 
                    async ON_APP()
                    { 
                        const dso = {
                                        type: 'control',
                                        selpro: 'LG_SEL_3010100_POP_07',
                                        para: [this.V_DATA.PK, this.user.THR_ABEMP_PK]
                                    }

                        const result = await this._dsoCall(dso, 'select', false) 
                        this.OnView_POP()
                    },  
                    async UN_APP(cancel_cause)
                    {
                        const dso = {
                                        type: 'control',
                                        selpro: 'LG_SEL_3010100_POP_06',
                                        para: [this.V_DATA.PK, cancel_cause]
                                    }

                        const result = await this._dsoCall(dso, 'select', false) ;
                        this.dlg_View = false; 
                    },
                    OnView_POP()
                    { 
                        //alert(this.__KEY__gridbottom);
                        this.getAPP_LEVEL();
                        if(Number(this.V_DATA.PK) <= 0)
                        {
                            this.$refs.alertDialog.showAlert("error", "Error", "PLS_CHOOSE_ONE_ROW");
                            return false;
                        }   
                        this.card_v_content     =true;
                        this.card_u_content     =false;
                        this.card_v_header      =true;
                        this.card_u_header      =false;
                        this.dlg_View = true; 
                        this.CRT_DATA_POP('V');
                        this.DXG_GridData_POP('D', this.V_DATA.PK);
                        this.DXG_GridData_POP('I', this.V_DATA.PK);
                    },
                    ON_WRITE_POP(obj)
                    {  
                        this.getAPP_LEVEL();
                        this.card_v_content     =false;
                        this.card_u_content     =true;
                        this.card_v_header      =false;
                        this.card_u_header      =true;
                        
                        switch(obj)
                        {
                            case 'M':
                                this.U_DATA.PK = this.V_DATA.PK;
                                this.CRT_DATA_POP('MN');
                                this.DXG_GridData_POP('D', this.U_DATA.PK);
                                this.DXG_GridData_POP('I', this.U_DATA.PK);
                            break;
                            case 'N':
                                console.log('ahihi')
                                this.U_DATA = this._initArray(this.U_PARAM);
                                this.U_DATA.PK = 0;
                                this.U_DATA.TCO_COMPANY_PK = this.TCO_COMPANY_PK;
                                this.DXG_GridData_POP('D', this.U_DATA.PK);
                                this.DXG_GridData_POP('I', this.U_DATA.PK);
                            break
                        }  
                        console.log(obj)
                        this.dlg_View = true;  
                        
                    },
                    async ON_SAVE_CRT_POP()
                    {
                            var p_action = Number(this.U_DATA.PK)>0?'U':'I'
                            this.U_DATA.PK = p_action == "I"?0:this.U_DATA.PK;
                            this.U_DATA._rowstatus = p_action; 
                            const dso = {
                                            type: 'control',
                                            selpro: 'LG_SEL_3010100_POP_09',
                                            updpro: 'LG_UPD_3010100_POP_10',
                                            para: [this.U_DATA.PK],
                                            elname: this.U_PARAM,
                                            data: this.U_DATA
                                        }   
                            const result = await this._dsoCall(dso, 'update', true); 
                            if(result) 
                            {
                                this.U_DATA = result; 
                                this.OnSave_POP('D')  ;
                                this.OnSave_POP('I')  ;
                            }  
                    },
                    async getAPP_LEVEL() 
                    {   
                        const result =  await this._getCommonCode("LGPUPR01",this.TCO_COMPANY_PK);  
                        this.cbo_app_level = result;
                        if(result.length>0)
                        {
                            this.cbo_sel_app_level = result[0].CODE
                        }

                        const result1 =  await this._getCommonCode("HR0008",this.TCO_COMPANY_PK);  
                        this.cbo_p1_level = result1;
                        this.cbo_p2_level = result1;
                        this.cbo_p3_level = result1;
                        this.cbo_p4_level = result1;
                        if(result1.length>0)
                        {
                            this.cbo_sel_p1_level = result1[0].CODE
                            this.cbo_sel_p2_level = result1[0].CODE
                            this.cbo_sel_p3_level = result1[0].CODE
                            this.cbo_sel_p4_level = result1[0].CODE
                        } 

                        const result2 =  await this._getCommonCode("ACAB0110",this.TCO_COMPANY_PK);  
                        this.cbo_ccy = result2;
                        if(result2.length>0)
                        {
                            this.cbo_sel_ccy = result2[0].CODE
                        } 

                        const G_BOOK_CCY =  await this._getCommonCode("ACBG0040",this.TCO_COMPANY_PK);   
                        if(G_BOOK_CCY.length>0)
                        {
                            this.BOOK_CCY =  G_BOOK_CCY[0].CODE ;  
                            this.GET_BOOK_RATE(this.U_DATA.REQ_DATE, this.BOOK_CCY); 
                        }  

                        const UNIT_TYPE =  await this._getCommonCode("LGPUPR03",this.TCO_COMPANY_PK);   
                        if(UNIT_TYPE.length>0)
                        { 
                            this.UNIT_TYPE_GRID = UNIT_TYPE; 
                        }  
                    }, 
                    async GET_EX_RATE(p_date, p_ccy_trans) 
                    {
                        if(p_ccy_trans != 'null' && p_ccy_trans != '')
                        {
                            var _rate_trans =  await this._getExchangeRate(p_date, this.user.TCO_COMPANY_PK, p_ccy_trans);  
                            this.TRANS_RATE  = this._formatCurrency(Number(_rate_trans), '', '2'); 
                        } 
                    }, 
                    async GET_BOOK_RATE(p_date, p_ccy_book) 
                    {
                        if(p_ccy_book != 'null' && p_ccy_book != '')
                        {
                            var _rate_book  =  await this._getExchangeRate(p_date, this.user.TCO_COMPANY_PK, p_ccy_book); 
                            this.BOOKS_RATE   =  this._formatCurrency(Number(_rate_book), '', '0');  
                        }
                    }, 
                    openEmployeeDialog(obj) 
                    { 
                        var  header = [
                                            {
                                                dataField: "ORG_NM",
                                                caption: this.$t("organization_name")
                                            },
                                            {
                                                dataField: "CODE",
                                                caption: this.$t("employee_id")
                                            },
                                            {
                                                dataField: "NAME",
                                                caption: this.$t("full_name")
                                            },
                                            {
                                                dataField: "FULL_FNAME",
                                                caption: this.$t("full_fname")
                                            },
                                            {
                                                dataField: "JOIN_DT",
                                                caption: this.$t("join_date")
                                            },
                                            {
                                                dataField: "PL_NM",
                                                caption: this.$t("pl_name")
                                            }
                                        ];
                        this.per_seq       = obj;
                        this.dialogTitle   = this.$t("employee_list");
                        this.codeLabel     = this.$t("employee_id");
                        this.nameLabel     = this.$t("employee_name");
                        this.dynamicHeader = this.header;
                        this.procedure     = "ac_sel_employee_adv";
                        this.autoSearch    = false;
                        this.$refs.refEmployeeAdvDialog.dialogIsShow = true;
                    },
                    callBackEmployeeAdvDialog(item) 
                    {
                        switch(this.per_seq)
                        {
                            case 'P1':
                                        this.U_DATA.PERSON_APP_NM1 = item.CODE + " - " + item.NAME;
                                        this.U_DATA.PERSON_APP_PK1 = item.PK;
                            break;
                            case 'P2':
                                        this.U_DATA.PERSON_APP_NM2 = item.CODE + " - " + item.NAME;
                                        this.U_DATA.PERSON_APP_PK2 = item.PK
                            break;
                            case 'P3':
                                        this.U_DATA.PERSON_APP_NM3 = item.CODE + " - " + item.NAME;
                                        this.U_DATA.PERSON_APP_PK3 = item.PK;
                            break;
                            case 'P4':
                                        this.U_DATA.PERSON_APP_NM4 = item.CODE + " - " + item.NAME;
                                        this.U_DATA.PERSON_APP_PK4 = item.PK;
                            break;
                        }  
                    },
                    ON_CLICK(obj)
                    {
                        switch(obj)
                        {
                            case 'UNSUB':
                                this.$refs.dlg_unconfirm.showConfirm(this.$t("do_you_want_to_unsubmit"),"warning");
                            break;
                            case 'APP':
                                this.$refs.dlg_app.showConfirm(this.$t("do_you_want_to_approve"));
                            break;
                            case 'UNAPP':
                                this.$refs.dlg_unapp.showConfirm(this.$t("do_you_want_to_unapprove"),"warning",true);
                            break;
                            case 'ACC':
                                console.log(Number(this.U_DATA.PK))
                                if(Number(this.U_DATA.PK) <= 0)
                                {
                                    this.ON_SAVE_CRT_POP();
                                }
                                this.$refs.accountDialog.dialogIsShow = true;
                            break;
                            case 'DEL_D':
                                this.$refs.dlg_deleteD.showConfirm(this.$t("do_you_want_to_delete"),"warning");
                            break;
                            case 'DEL_I':
                                this.$refs.dlg_deleteI.showConfirm(this.$t("do_you_want_to_delete"),"warning");
                            break;
                        }
                    },
                    On_fill_acc(item) 
                    { 
                         //console.log(item);
                            var e = {};
                                e._rowstatus        = 'I'  
                                e.TAC_DRPD_PK       = 0;
                                e.TAC_ABACTCODE_PK  = item.PK,
                                e.AC_NM             = item.AC_CD+'-'+ item.AC_NM == ''?(item.AC_LNM==''?item.AC_KNM:item.AC_LNM):item.AC_NM 
                                e.REQ_CCY           = item.CCY;
                                e.TR_AMT            = 0
                                e.BK_AMT            = 0; 
                                e.TAC_DRPM_PK       = this.U_DATA.PK;
                                e.EX_RATE           = 1;//Number(this.TRANS_RATE);
                                e.BOOK_RATE         = 1;//Number(this.BOOKS_RATE);

                            if(!this.dxg_gridpopdetail.find(x => x.TAC_ABACTCODE_PK == item.TAC_ABACTCODE_PK)) 
                            {
                                this.dxg_gridpopdetail.push(e); 
                            }  
                         
                        this.$refs.grid_pop_detail.instance.refresh();
                        //console.log(this.dxg_gridpopdetail);
                    },
                    async On_Delete_POP(obj)
                    {
                            switch(obj)
                            {
                                case 'D': 
                                            this.dxg_gridpopdetail[this.sel_row_pop_d]._rowstatus = 'D'; 
                                            this.OnSave_POP('D');
                                break;
                                 case 'I': 
                                            this.dxg_gridpopitem[this.sel_row_pop_i]._rowstatus = 'D'; 
                                            this.OnSave_POP('I');
                                break;
                            }
                    },
                    async OnSave_POP(obj)
                    {       
                        var param ;
                        switch(obj)
                        {   
                             
                            case "D":
                                        this.$refs.grid_pop_detail.instance.saveEditData().then(async ()=>{

                                        
                                            const dataIsModifiedR = this.dxg_gridpopdetail.some(x => x._rowstatus !== "")
                                            this.param =[this.U_DATA.PK];
                                            if(dataIsModifiedR) 
                                            {
                                                const dso = 
                                                {
                                                    type: 'grid',
                                                    selpro: 'LG_SEL_3010100_POP_02',
                                                    updpro: 'LG_UPD_3010100_POP_11',
                                                    para: this.param,
                                                    elname: [ '_rowstatus', 'TAC_DRPD_PK', 'TAC_ABACTCODE_PK', 'REQ_CCY', 'TR_AMT','BK_AMT','TAC_DRPM_PK','EX_RATE','BOOK_RATE' ],
                                                    data: this.dxg_gridpopdetail
                                                }
                                                this.dxg_gridpopdetail = await this._dsoCall(dso, 'update', true)

                                            }
                                        })
                            break;
                            case "I":
                                        this.$refs.grid_pop_item.instance.saveEditData().then(async ()=>{

                                        
                                            const dataIsModifiedR = this.dxg_gridpopitem.some(x => x._rowstatus !== "")
                                            this.param =[this.U_DATA.PK];
                                            if(dataIsModifiedR) 
                                            {
                                                const dso = 
                                                {
                                                    type: 'grid',
                                                    selpro: 'LG_SEL_3010100_POP_03',
                                                    updpro: 'LG_UPD_3010100_POP_12',
                                                    para: this.param,
                                                    elname: [ '_rowstatus', 'TAC_DRPM_PK', 'PK', 'NUM', 'ITEM','STANDARD','UNIT','QTY','U_PRICE','TRANS_AMT','BOOK_AMT','REMARK','TAC_ABACTCODE_PK','BOOK_RATE','TR_RATE'],
                                                    data: this.dxg_gridpopitem
                                                }
                                                this.dxg_gridpopitem = await this._dsoCall(dso, 'update', true)
                                                this.DXG_GridData_POP('D', this.U_DATA.PK);
                                            }
                                        })
                            break;
                        }  
                        this.sel_row_pop_d = -1;
                        this.sel_row_pop_i = -1;
                    },
                    OnAddNew_POPI()
                    {
                        //debugger
                        if(this.sel_row_pop_d == -1)
                        {
                             this.$refs.alertDialog.showAlert("warning", "warning", "PLS_CHOOSE_1_ACC");
                             return;
                        }  
                        var d_pk = this.dxg_gridpopdetail[this.sel_row_pop_d].TAC_DRPD_PK
                        var P_TAC_ABACTCODE_PK = this.dxg_gridpopdetail[this.sel_row_pop_d].TAC_ABACTCODE_PK;
                        var P_AC_NM = this.dxg_gridpopdetail[this.sel_row_pop_d].AC_NM;
                        if(d_pk == 0)
                        {
                              this.OnSave_POP('D');
                        } 
                        
                        var e = {};
                        e._rowstatus           = 'I'  
                        e.TAC_DRPM_PK          = this.U_DATA.PK;
                        e.PK                   = 0;
                        e.NUM                  = this.dxg_gridpopitem.length+1;
                        e.ITEM                 = "";
                        e.STANDARD             = "";
                        e.UNIT                 = "";
                        e.QTY                  = 0;
                        e.U_PRICE              = 0;
                        e.TRANS_AMT            = 0;
                        e.BOOK_AMT             = 0;
                        e.REMARK               = "";
                        e.TAC_ABACTCODE_PK     = P_TAC_ABACTCODE_PK
                        e.AC_NM                = P_AC_NM
                        e.BOOK_RATE            = 1;//Number(this.BOOKS_RATE);
                        e.TR_RATE              = 1;//Number(this.TRANS_RATE); 
                        this.dxg_gridpopitem.push(e);   
                        this.$refs.grid_pop_item.instance.refresh();
                    }, 
                    ON_FILL_RATE()
                    {
                        if(this.sel_row_pop_d == -1)
                        {
                             this.$refs.alertDialog.showAlert("warning", "warning", "PLS_CHOOSE_1_ACC");
                             return;
                        } 
                            this.dxg_gridpopdetail[this.sel_row_pop_d]._rowstatus = 'U';
                            this.dxg_gridpopdetail[this.sel_row_pop_d].EX_RATE   = 1;//this.TRANS_RATE;
                            this.dxg_gridpopdetail[this.sel_row_pop_d].BOOK_RATE = 1;//this.BOOKS_RATE;
                            this.dxg_gridpopdetail[this.sel_row_pop_d].BK_AMT    = Math.round(Number(this.dxg_gridpopdetail[this.sel_row_pop_d].TR_AMT)/Number(this.dxg_gridpopdetail[this.sel_row_pop_d].BOOK_RATE),2);
                            for (var j = 0 ; j <= this.dxg_gridpopitem.length -1; j++ )
                            {
                                if( this.dxg_gridpopdetail[this.sel_row_pop_d].TAC_ABACTCODE_PK == this.dxg_gridpopitem[j].this.TAC_ABACTCODE_PK)
                                {
                                        this.dxg_gridpopitem[j]._rowstatus = 'U';
                                        this.dxg_gridpopitem[j].TR_RATE   = 1;//this.TRANS_RATE
                                        this.dxg_gridpopitem[j].BOOK_RATE = 1;//this.BOOKS_RATE
                                        this.dxg_gridpopitem[j].BOOK_AMT  = Math.round(Number(this.dxg_gridpopitem[i].TRANS_AMT)/Number(this.dxg_gridpopitem[j].BOOK_RATE),2);
                                }
                            } 
                            this.$refs.grid_pop_detail.instance.refresh();
                            this.$refs.grid_pop_item.instance.refresh();
                        
                    } ,
                    hasValue(value) 
                    {
                        if (typeof value == "number") return true;
                        else if (value == null || value == undefined || value == "null")
                            return false;

                        if (typeof value == "object") {
                            for (var i = 0; i < value.length; i++) {
                            if (value[i] == null || value[i] == undefined || value[i] == "null") {
                                return false;
                            }
                            }
                        } else if (typeof value == "string") {
                            if (value == null || value == undefined || value == "null") {
                            return false;
                            }
                        }
                        return true;
                        },
            } 
    };
/*==================================================================== END export default  ========================================================================================*/ 
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
 
