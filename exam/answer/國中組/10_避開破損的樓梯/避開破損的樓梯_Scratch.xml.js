window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="scratch">
  <variables>
    <variable type="Array" id="var_1">破損清單</variable>
    <variable type="other" id="var_2">階數</variable>
    <variable type="other" id="var_3">破損個數</variable>
    <variable type="other" id="var_4">前兩階走法</variable>
    <variable type="other" id="var_5">前一階走法</variable>
    <variable type="other" id="var_6">第幾階</variable>
    <variable type="other" id="var_7">清單位置</variable>
    <variable type="other" id="var_8">走法</variable>
  </variables>
  <block type="javascript_start_scratch" id="blk_start" x="30" y="30">
    <next>
      <block type="javascript_data_input_scratch" id="blk_input1">
        <value name="TEXT">
          <shadow type="text_noquotes" id="shd2">
            <field name="TEXT"></field>
          </shadow>
        </value>
        <next>
          <block type="variables_set_other" id="blk_set4">
            <field name="VAR" id="var_2" variabletype="other">階數</field>
            <value name="VALUE">
              <shadow type="text_noquotes" id="shd5">
                <field name="TEXT">0</field>
              </shadow>
              <block type="javascript_data_input_get_scratch" id="blk_answer3"></block>
            </value>
            <next>
              <block type="javascript_data_input_scratch" id="blk_input6">
                <value name="TEXT">
                  <shadow type="text_noquotes" id="shd7">
                    <field name="TEXT"></field>
                  </shadow>
                </value>
                <next>
                  <block type="variables_set_other" id="blk_set9">
                    <field name="VAR" id="var_3" variabletype="other">破損個數</field>
                    <value name="VALUE">
                      <shadow type="text_noquotes" id="shd10">
                        <field name="TEXT">0</field>
                      </shadow>
                      <block type="javascript_data_input_get_scratch" id="blk_answer8"></block>
                    </value>
                    <next>
                      <block type="list_deletealloflist_scratch" id="blk_lclr11">
                        <field name="VAR" id="var_1" variabletype="Array">破損清單</field>
                        <next>
                          <block type="controls_repeat_ext_scratch" id="blk_rep12">
                            <value name="TIMES">
                              <shadow type="math_number" id="shd13">
                                <field name="NUM">0</field>
                              </shadow>
                              <block type="variables_get_other" id="blk_get14">
                                <field name="VAR" id="var_3" variabletype="other">破損個數</field>
                              </block>
                            </value>
                            <statement name="DO">
                              <block type="javascript_data_input_scratch" id="blk_input15">
                                <value name="TEXT">
                                  <shadow type="text_noquotes" id="shd16">
                                    <field name="TEXT"></field>
                                  </shadow>
                                </value>
                                <next>
                                  <block type="list_addtolist_scratch" id="blk_ladd17">
                                    <value name="ITEM">
                                      <shadow type="text_noquotes" id="shd19">
                                        <field name="TEXT">0</field>
                                      </shadow>
                                      <block type="javascript_data_input_get_scratch" id="blk_answer18"></block>
                                    </value>
                                    <field name="VAR" id="var_1" variabletype="Array">破損清單</field>
                                  </block>
                                </next>
                              </block>
                            </statement>
                            <next>
                              <block type="variables_set_other" id="blk_set20">
                                <field name="VAR" id="var_4" variabletype="other">前兩階走法</field>
                                <value name="VALUE">
                                  <shadow type="text_noquotes" id="shd21">
                                    <field name="TEXT">0</field>
                                  </shadow>
                                </value>
                                <next>
                                  <block type="variables_set_other" id="blk_set22">
                                    <field name="VAR" id="var_5" variabletype="other">前一階走法</field>
                                    <value name="VALUE">
                                      <shadow type="text_noquotes" id="shd23">
                                        <field name="TEXT">1</field>
                                      </shadow>
                                    </value>
                                    <next>
                                      <block type="variables_set_other" id="blk_set24">
                                        <field name="VAR" id="var_6" variabletype="other">第幾階</field>
                                        <value name="VALUE">
                                          <shadow type="text_noquotes" id="shd25">
                                            <field name="TEXT">1</field>
                                          </shadow>
                                        </value>
                                        <next>
                                          <block type="variables_set_other" id="blk_set26">
                                            <field name="VAR" id="var_7" variabletype="other">清單位置</field>
                                            <value name="VALUE">
                                              <shadow type="text_noquotes" id="shd27">
                                                <field name="TEXT">1</field>
                                              </shadow>
                                            </value>
                                            <next>
                                              <block type="controls_whileUntil_scratch" id="blk_while28">
                                                <field name="MODE">WHILE</field>
                                                <value name="BOOL">
                                                  <block type="logic_compare" id="blk_cmp29">
                                                    <field name="OP">LTE</field>
                                                    <value name="A">
                                                      <shadow type="text_noquotes" id="shd30">
                                                        <field name="TEXT">0</field>
                                                      </shadow>
                                                      <block type="variables_get_other" id="blk_get31">
                                                        <field name="VAR" id="var_6" variabletype="other">第幾階</field>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <shadow type="text_noquotes" id="shd32">
                                                        <field name="TEXT">0</field>
                                                      </shadow>
                                                      <block type="variables_get_other" id="blk_get33">
                                                        <field name="VAR" id="var_2" variabletype="other">階數</field>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </value>
                                                <statement name="DO">
                                                  <block type="variables_set_other" id="blk_set34">
                                                    <field name="VAR" id="var_8" variabletype="other">走法</field>
                                                    <value name="VALUE">
                                                      <shadow type="text_noquotes" id="shd35">
                                                        <field name="TEXT">0</field>
                                                      </shadow>
                                                      <block type="math_arithmetic" id="blk_arith36">
                                                        <field name="OP">ADD</field>
                                                        <value name="A">
                                                          <shadow type="math_number" id="shd37">
                                                            <field name="NUM">0</field>
                                                          </shadow>
                                                          <block type="variables_get_other" id="blk_get38">
                                                            <field name="VAR" id="var_5" variabletype="other">前一階走法</field>
                                                          </block>
                                                        </value>
                                                        <value name="B">
                                                          <shadow type="math_number" id="shd39">
                                                            <field name="NUM">0</field>
                                                          </shadow>
                                                          <block type="variables_get_other" id="blk_get40">
                                                            <field name="VAR" id="var_4" variabletype="other">前兩階走法</field>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </value>
                                                    <next>
                                                      <block type="controls_if_1_scratch" id="blk_if41">
                                                        <value name="condition">
                                                          <block type="logic_compare" id="blk_cmp42">
                                                            <field name="OP">LTE</field>
                                                            <value name="A">
                                                              <shadow type="text_noquotes" id="shd43">
                                                                <field name="TEXT">0</field>
                                                              </shadow>
                                                              <block type="variables_get_other" id="blk_get44">
                                                                <field name="VAR" id="var_7" variabletype="other">清單位置</field>
                                                              </block>
                                                            </value>
                                                            <value name="B">
                                                              <shadow type="text_noquotes" id="shd45">
                                                                <field name="TEXT">0</field>
                                                              </shadow>
                                                              <block type="list_lengthoflist_scratch" id="blk_llen46">
                                                                <field name="VAR" id="var_1" variabletype="Array">破損清單</field>
                                                              </block>
                                                            </value>
                                                          </block>
                                                        </value>
                                                        <statement name="statement_if">
                                                          <block type="controls_if_1_scratch" id="blk_if47">
                                                            <value name="condition">
                                                              <block type="logic_compare" id="blk_cmp48">
                                                                <field name="OP">EQ</field>
                                                                <value name="A">
                                                                  <shadow type="text_noquotes" id="shd49">
                                                                    <field name="TEXT">0</field>
                                                                  </shadow>
                                                                  <block type="list_itemoflist_scratch" id="blk_litem50">
                                                                    <field name="VAR" id="var_1" variabletype="Array">破損清單</field>
                                                                    <value name="INDEX">
                                                                      <shadow type="math_number" id="shd51">
                                                                        <field name="NUM">0</field>
                                                                      </shadow>
                                                                      <block type="variables_get_other" id="blk_get52">
                                                                        <field name="VAR" id="var_7" variabletype="other">清單位置</field>
                                                                      </block>
                                                                    </value>
                                                                  </block>
                                                                </value>
                                                                <value name="B">
                                                                  <shadow type="text_noquotes" id="shd53">
                                                                    <field name="TEXT">0</field>
                                                                  </shadow>
                                                                  <block type="variables_get_other" id="blk_get54">
                                                                    <field name="VAR" id="var_6" variabletype="other">第幾階</field>
                                                                  </block>
                                                                </value>
                                                              </block>
                                                            </value>
                                                            <statement name="statement_if">
                                                              <block type="variables_set_other" id="blk_set55">
                                                                <field name="VAR" id="var_8" variabletype="other">走法</field>
                                                                <value name="VALUE">
                                                                  <shadow type="text_noquotes" id="shd56">
                                                                    <field name="TEXT">0</field>
                                                                  </shadow>
                                                                </value>
                                                                <next>
                                                                  <block type="math_change_other" id="blk_chg57">
                                                                    <field name="VAR" id="var_7" variabletype="other">清單位置</field>
                                                                    <value name="DELTA">
                                                                      <shadow type="math_number" id="shd58">
                                                                        <field name="NUM">1</field>
                                                                      </shadow>
                                                                    </value>
                                                                  </block>
                                                                </next>
                                                              </block>
                                                            </statement>
                                                          </block>
                                                        </statement>
                                                        <next>
                                                          <block type="variables_set_other" id="blk_set59">
                                                            <field name="VAR" id="var_4" variabletype="other">前兩階走法</field>
                                                            <value name="VALUE">
                                                              <shadow type="text_noquotes" id="shd60">
                                                                <field name="TEXT">0</field>
                                                              </shadow>
                                                              <block type="variables_get_other" id="blk_get61">
                                                                <field name="VAR" id="var_5" variabletype="other">前一階走法</field>
                                                              </block>
                                                            </value>
                                                            <next>
                                                              <block type="variables_set_other" id="blk_set62">
                                                                <field name="VAR" id="var_5" variabletype="other">前一階走法</field>
                                                                <value name="VALUE">
                                                                  <shadow type="text_noquotes" id="shd63">
                                                                    <field name="TEXT">0</field>
                                                                  </shadow>
                                                                  <block type="variables_get_other" id="blk_get64">
                                                                    <field name="VAR" id="var_8" variabletype="other">走法</field>
                                                                  </block>
                                                                </value>
                                                                <next>
                                                                  <block type="math_change_other" id="blk_chg65">
                                                                    <field name="VAR" id="var_6" variabletype="other">第幾階</field>
                                                                    <value name="DELTA">
                                                                      <shadow type="math_number" id="shd66">
                                                                        <field name="NUM">1</field>
                                                                      </shadow>
                                                                    </value>
                                                                  </block>
                                                                </next>
                                                              </block>
                                                            </next>
                                                          </block>
                                                        </next>
                                                      </block>
                                                    </next>
                                                  </block>
                                                </statement>
                                                <next>
                                                  <block type="javascript_data_output_scratch" id="blk_output67">
                                                    <value name="TEXT">
                                                      <shadow type="text_noquotes" id="shd68">
                                                        <field name="TEXT"></field>
                                                      </shadow>
                                                      <block type="variables_get_other" id="blk_get69">
                                                        <field name="VAR" id="var_5" variabletype="other">前一階走法</field>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </next>
                                              </block>
                                            </next>
                                          </block>
                                        </next>
                                      </block>
                                    </next>
                                  </block>
                                </next>
                              </block>
                            </next>
                          </block>
                        </next>
                      </block>
                    </next>
                  </block>
                </next>
              </block>
            </next>
          </block>
        </next>
      </block>
    </next>
  </block>
</xml>
`;
